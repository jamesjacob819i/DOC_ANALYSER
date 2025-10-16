'use client';

import { useState } from 'react';
import { Upload, FileText, Brain } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import API_ENDPOINTS, { getFileUrl } from '@/lib/api';
import UploadComponent from '@/components/UploadComponent';
import PDFPreview from '@/components/PDFPreview';
import AnalysisResults from '@/components/AnalysisResults';
import LanguageSelector from '@/components/LanguageSelector';
import { useLanguage } from '@/components/LanguageProvider';

interface UploadedFile {
  fileName: string;
  originalName: string;
  filePath: string;
  fileSize: number;
  pageCount: number;
  textLength: number;
  extractedText: string;
  uploadedAt: string;
}

interface AnalysisData {
  fileName: string;
  analysis: {
    verification?: {
      confidence?: number;
    };
    [key: string]: unknown;
  };
  analyzedAt: string;
  textLength: number;
}

export default function Home() {
  const { t } = useLanguage();
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  const handleFileUploaded = (fileData: UploadedFile) => {
    setUploadedFile(fileData);
    setAnalysisData(null); // Reset previous analysis
    toast.success(t('uploadSuccessMsg'), {
      description: `${t('file')}: ${fileData.originalName} (${fileData.pageCount} ${t('pages')})`
    });
  };

  const handleAnalyze = async () => {
    if (!uploadedFile) return;

    setIsAnalyzing(true);
    setAnalysisProgress(0);

    try {
      toast.info(t('startingAnalysis'), {
        description: t('analysisWait')
      });

      // Simulate progress
      const progressInterval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 500);

      const response = await fetch(API_ENDPOINTS.analyze, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          extractedText: uploadedFile.extractedText,
          fileName: uploadedFile.originalName,
        }),
      });

      clearInterval(progressInterval);
      setAnalysisProgress(100);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Analysis failed: ${response.statusText}`);
      }

      const result = await response.json();
      setAnalysisData(result.data);
      
      toast.success(t('analysisComplete'), {
        description: `${t('document')} ${t('analyzed')} ${t('confidence')}: ${Math.round((result.data.analysis.verification?.confidence || 0) * 100)}%`
      });

    } catch (error) {
      console.error('Analysis error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Analysis failed';
      
      toast.error(t('analysisFailed'), {
        description: errorMessage.includes('fetch') 
          ? t('serverError')
          : errorMessage
      });
    } finally {
      setIsAnalyzing(false);
      setTimeout(() => setAnalysisProgress(0), 1000);
    }
  };

  const handleReset = () => {
    setUploadedFile(null);
    setAnalysisData(null);
    setIsAnalyzing(false);
    setAnalysisProgress(0);
    toast.info(t('readyForNew'));
  };

  return (
    <div className="min-h-screen bg-app-light-yellow">
      {/* Header */}
      <header className="bg-app-black text-app-light-yellow shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <FileText className="h-8 w-8 text-app-purple" />
              <h1 className="text-xl font-bold">{t('appTitle')}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Brain className="h-5 w-5 text-app-pink" />
                <span className="text-sm hidden sm:inline">{t('poweredBy')}</span>
              </div>
              <LanguageSelector />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-app-black mb-4">
              {t('welcomeTitle')}
            </h2>
            <p className="text-lg text-app-black/70 max-w-2xl mx-auto">
              {t('welcomeDescription')}
            </p>
          </div>

          {/* Upload Section */}
          {!uploadedFile && (
            <Card className="bg-white border-app-pink border-2">
              <CardHeader className="text-center">
                <CardTitle className="text-app-black flex items-center justify-center space-x-2">
                  <Upload className="h-6 w-6 text-app-purple" />
                  <span>{t('uploadTitle')}</span>
                </CardTitle>
                <CardDescription className="text-app-black/60">
                  {t('uploadDescription')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <UploadComponent onFileUploaded={handleFileUploaded} />
              </CardContent>
            </Card>
          )}

          {/* Analysis Section */}
          {uploadedFile && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* File Info & Preview */}
              <div className="space-y-6">
                <Card className="bg-white border-app-pink border-2">
                  <CardHeader>
                    <CardTitle className="text-app-black flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-app-purple" />
                      <span>Document Information</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="text-sm text-app-black">
                      <strong>File:</strong> {uploadedFile.originalName}
                    </div>
                    <div className="text-sm text-app-black">
                      <strong>Size:</strong> {(uploadedFile.fileSize / 1024 / 1024).toFixed(2)} MB
                    </div>
                    <div className="text-sm text-app-black">
                      <strong>Pages:</strong> {uploadedFile.pageCount}
                    </div>
                    <div className="text-sm text-app-black">
                      <strong>Text Length:</strong> {uploadedFile.textLength.toLocaleString()} characters
                    </div>
                    <div className="text-sm text-app-black">
                      <strong>Uploaded:</strong> {new Date(uploadedFile.uploadedAt).toLocaleString()}
                    </div>
                  </CardContent>
                </Card>

                <PDFPreview filePath={getFileUrl(uploadedFile.filePath)} />
              </div>

              {/* Analysis Controls & Results */}
              <div className="space-y-6">
                {!analysisData && !isAnalyzing && (
                  <Card className="bg-white border-app-purple border-2">
                    <CardHeader>
                      <CardTitle className="text-app-black flex items-center space-x-2">
                        <Brain className="h-5 w-5 text-app-purple" />
                        <span>AI Analysis</span>
                      </CardTitle>
                      <CardDescription className="text-app-black/60">
                        Run AI analysis to extract insights from your document
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Button 
                        onClick={handleAnalyze}
                        className="w-full bg-app-purple hover:bg-app-purple/90 text-app-light-yellow"
                        size="lg"
                      >
                        <Brain className="h-5 w-5 mr-2" />
                        Analyze Document
                      </Button>
                      <Button 
                        onClick={handleReset}
                        variant="outline"
                        className="w-full border-app-pink text-app-black hover:bg-app-pink/10"
                      >
                        Upload Different Document
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {isAnalyzing && (
                  <Card className="bg-white border-app-purple border-2">
                    <CardHeader>
                      <CardTitle className="text-app-black flex items-center space-x-2">
                        <Brain className="h-5 w-5 text-app-purple animate-pulse" />
                        <span>Analyzing Document...</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Progress value={analysisProgress} className="w-full" />
                      <p className="text-sm text-app-black/70 text-center">
                        AI is processing your document. This may take a few moments...
                      </p>
                    </CardContent>
                  </Card>
                )}

                {analysisData && (
                  <AnalysisResults 
                    data={analysisData} 
                    onReset={handleReset}
                    onReanalyze={handleAnalyze}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-app-black text-app-light-yellow mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <p className="text-sm">
              {t('footerText')} © {new Date().getFullYear()}
            </p>
            <p className="text-xs mt-1 text-app-pink">
              {t('footerSubtext')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

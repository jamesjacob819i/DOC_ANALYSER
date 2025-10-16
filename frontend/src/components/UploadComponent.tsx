'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import API_ENDPOINTS from '@/lib/api';
import { useLanguage } from '@/components/LanguageProvider';

interface UploadComponentProps {
  onFileUploaded: (fileData: {
    fileName: string;
    originalName: string;
    filePath: string;
    fileSize: number;
    pageCount: number;
    textLength: number;
    extractedText: string;
    uploadedAt: string;
  }) => void;
}

interface UploadState {
  isUploading: boolean;
  uploadProgress: number;
  error: string | null;
  success: boolean;
}

export default function UploadComponent({ onFileUploaded }: UploadComponentProps) {
  const { t } = useLanguage();
  const [uploadState, setUploadState] = useState<UploadState>({
    isUploading: false,
    uploadProgress: 0,
    error: null,
    success: false
  });

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Validate file type
    if (file.type !== 'application/pdf') {
      const errorMsg = t('invalidFileType');
      setUploadState(prev => ({
        ...prev,
        error: errorMsg,
        success: false
      }));
      toast.error(t('uploadFailed'), { description: errorMsg });
      return;
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      const errorMsg = t('fileTooLarge');
      setUploadState(prev => ({
        ...prev,
        error: errorMsg,
        success: false
      }));
      toast.error(t('uploadFailed'), { description: errorMsg });
      return;
    }

    setUploadState({
      isUploading: true,
      uploadProgress: 0,
      error: null,
      success: false
    });

    try {
      const formData = new FormData();
      formData.append('pdf', file);

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadState(prev => ({
          ...prev,
          uploadProgress: Math.min(prev.uploadProgress + 10, 90)
        }));
      }, 200);

      const response = await fetch(API_ENDPOINTS.upload, {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Upload failed');
      }

      const result = await response.json();

      setUploadState({
        isUploading: false,
        uploadProgress: 100,
        error: null,
        success: true
      });

      // Call the callback with the uploaded file data
      onFileUploaded(result.data);

      // Reset success state after a delay
      setTimeout(() => {
        setUploadState(prev => ({ ...prev, success: false, uploadProgress: 0 }));
      }, 2000);

    } catch (error) {
      console.error('Upload error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Upload failed. Please try again.';
      
      setUploadState({
        isUploading: false,
        uploadProgress: 0,
        error: errorMessage,
        success: false
      });

      toast.error(t('uploadFailed'), {
        description: errorMessage.includes('fetch') 
          ? t('connectionError')
          : errorMessage
      });
    }
  }, [onFileUploaded, t]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    multiple: false,
    disabled: uploadState.isUploading
  });

  const resetError = () => {
    setUploadState(prev => ({ ...prev, error: null }));
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200
          ${isDragActive 
            ? 'border-app-purple bg-app-purple/5 scale-105' 
            : 'border-app-pink hover:border-app-purple hover:bg-app-pink/5'
          }
          ${uploadState.isUploading ? 'pointer-events-none opacity-75' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        <div className="space-y-4">
          {uploadState.isUploading ? (
            <Loader2 className="h-12 w-12 text-app-purple mx-auto animate-spin" />
          ) : uploadState.success ? (
            <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto" />
          ) : (
            <Upload className="h-12 w-12 text-app-purple mx-auto" />
          )}

          <div>
            {uploadState.isUploading ? (
              <div className="space-y-2">
                <p className="text-app-black font-medium">{t('uploading')}</p>
                <Progress value={uploadState.uploadProgress} className="w-full" />
                <p className="text-sm text-app-black/60">
                  {uploadState.uploadProgress < 90 
                    ? t('uploadingFile') 
                    : t('extractingText')
                  }
                </p>
              </div>
            ) : uploadState.success ? (
              <div>
                <p className="text-green-600 font-medium">{t('uploadSuccess')}</p>
                <p className="text-sm text-app-black/60">{t('uploadReady')}</p>
              </div>
            ) : (
              <div>
                <p className="text-app-black font-medium">
                  {isDragActive 
                    ? t('uploadInstructions').split(',')[0] + '...' 
                    : t('uploadInstructions')
                  }
                </p>
                <p className="text-sm text-app-black/60 mt-2">
                  {t('uploadSupports')}
                </p>
              </div>
            )}
          </div>

          {!uploadState.isUploading && !uploadState.success && (
            <div className="flex items-center justify-center space-x-2 text-sm text-app-black/60">
              <FileText className="h-4 w-4" />
              <span>{t('pdfOnly')}</span>
            </div>
          )}
        </div>
      </div>

      {/* Error Display */}
      {uploadState.error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-800 font-medium">{t('uploadFailed')}</p>
              <p className="text-red-700 text-sm mt-1">{uploadState.error}</p>
            </div>
            <Button
              onClick={resetError}
              variant="ghost"
              size="sm"
              className="text-red-600 hover:text-red-800"
            >
              Dismiss
            </Button>
          </div>
        </div>
      )}

      {/* Upload Instructions */}
      <div className="mt-6 p-4 bg-app-pink/10 border border-app-pink/20 rounded-lg">
        <h3 className="text-app-black font-medium mb-2">{t('uploadRequirementsTitle')}</h3>
        <ul className="text-sm text-app-black/70 space-y-1">
          <li>• {t('fileFormat')}</li>
          <li>• {t('maxSize')}</li>
          <li>• {t('readableText')}</li>
          <li>• {t('legalDocs')}</li>
        </ul>
      </div>
    </div>
  );
}
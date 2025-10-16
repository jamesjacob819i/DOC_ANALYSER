'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { ChevronLeft, ChevronRight, Eye, AlertCircle, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/LanguageProvider';

// Dynamically import react-pdf components to avoid SSR issues
const Document = dynamic(
  () => import('react-pdf').then((mod) => mod.Document),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 text-app-purple animate-spin" />
      </div>
    ),
  }
);

const Page = dynamic(
  () => import('react-pdf').then((mod) => mod.Page),
  { ssr: false }
);

interface PDFPreviewProps {
  filePath: string;
}

export default function PDFPreview({ filePath }: PDFPreviewProps) {
  const { t } = useLanguage();
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Set up PDF.js worker only on client side
    if (typeof window !== 'undefined') {
      import('react-pdf').then((pdfjs) => {
        pdfjs.pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.pdfjs.version}/build/pdf.worker.min.mjs`;
      });
    }
  }, []);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setLoading(false);
    setError(null);
  }

  function onDocumentLoadError(error: Error) {
    console.error('PDF load error:', error);
    setError(t('previewUnavailable'));
    setLoading(false);
  }

  const goToPrevPage = () => {
    setPageNumber(prev => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setPageNumber(prev => Math.min(prev + 1, numPages || 1));
  };

  // Don't render PDF components on server side
  if (!isClient) {
    return (
      <Card className="bg-white border-app-pink border-2">
        <CardHeader>
          <CardTitle className="text-app-black flex items-center space-x-2">
            <Eye className="h-5 w-5 text-app-purple" />
            <span>{t('pdfPreviewTitle')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border border-app-pink/20 rounded-lg overflow-hidden bg-gray-50">
            <div className="flex items-center justify-center h-96">
              <div className="text-center space-y-2">
                <Loader2 className="h-8 w-8 text-app-purple animate-spin mx-auto" />
                <p className="text-app-black/60">Initializing PDF preview...</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <Card className="bg-white border-app-pink border-2">
      <CardHeader>
        <CardTitle className="text-app-black flex items-center space-x-2">
          <Eye className="h-5 w-5 text-app-purple" />
          <span>PDF Preview</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* PDF Document */}
          <div className="border border-app-pink/20 rounded-lg overflow-hidden bg-gray-50">
            {loading && (
              <div className="flex items-center justify-center h-96">
                <div className="text-center space-y-2">
                  <Loader2 className="h-8 w-8 text-app-purple animate-spin mx-auto" />
                  <p className="text-app-black/60">{t('loadingPreview')}</p>
                </div>
              </div>
            )}

            {error && (
              <div className="flex items-center justify-center h-96">
                <div className="text-center space-y-3">
                  <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
                  <div>
                    <p className="text-red-600 font-medium">{t('previewUnavailable')}</p>
                    <p className="text-sm text-red-500 mt-1">{error}</p>
                    <p className="text-xs text-app-black/60 mt-2">
                      {t('previewSuccess')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!loading && !error && (
              <div className="flex justify-center">
                <Document
                  file={filePath}
                  onLoadSuccess={onDocumentLoadSuccess}
                  onLoadError={onDocumentLoadError}
                  loading={
                    <div className="flex items-center justify-center h-96">
                      <Loader2 className="h-8 w-8 text-app-purple animate-spin" />
                    </div>
                  }
                >
                  <Page
                    pageNumber={pageNumber}
                    width={400}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    loading={
                      <div className="flex items-center justify-center h-96">
                        <Loader2 className="h-6 w-6 text-app-purple animate-spin" />
                      </div>
                    }
                  />
                </Document>
              </div>
            )}
          </div>

          {/* Navigation Controls */}
          {numPages && numPages > 1 && (
            <div className="flex items-center justify-between">
              <Button
                onClick={goToPrevPage}
                disabled={pageNumber <= 1}
                variant="outline"
                size="sm"
                className="border-app-pink text-app-black hover:bg-app-pink/10"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                {t('previous')}
              </Button>

              <div className="flex items-center space-x-2">
                <span className="text-sm text-app-black">
                  {t('pageOf', { current: pageNumber, total: numPages })}
                </span>
              </div>

              <Button
                onClick={goToNextPage}
                disabled={pageNumber >= numPages}
                variant="outline"
                size="sm"
                className="border-app-pink text-app-black hover:bg-app-pink/10"
              >
                {t('next')}
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          )}

          {/* Single Page Info */}
          {numPages === 1 && (
            <div className="text-center">
              <span className="text-sm text-app-black/60">{t('singlePage')}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
'use client';

import { Toaster } from '@/components/ui/sonner';

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          background: '#FFF59D',
          border: '1px solid #D473D4',
          color: '#000000',
        },
      }}
    />
  );
}
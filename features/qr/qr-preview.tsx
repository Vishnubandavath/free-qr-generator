'use client';

import { memo, useEffect, useRef } from 'react';
import { createQRInstance } from '@/lib/qr-generator';
import { QRConfig, QRType } from '@/types/qr';

interface QRPreviewProps {
  qrConfig: Partial<QRConfig>;
  qrData: string;
  type?: QRType;
}

function QRPreview({ qrConfig, qrData, type = 'url' }: QRPreviewProps) {
  const qrRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!qrRef.current || !qrData) return;

    // Clear previous timeout
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Debounce QR generation for performance
    debounceRef.current = setTimeout(() => {
      if (!qrRef.current) return;
      
      try {
        const config: QRConfig = {
          ...qrConfig,
          type,
          data: qrData,
          width: qrConfig.width || 400,
          height: qrConfig.height || 400,
        } as QRConfig;

        const qrInstance = createQRInstance(config);
        qrRef.current.innerHTML = '';
        qrInstance.append(qrRef.current);
      } catch (error) {
        console.error('Error generating QR:', error);
      }
    }, 150);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [qrData, qrConfig]);

  return (
    <div className="flex items-center justify-center rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 p-6 sm:p-10 lg:p-12 w-full transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
      <div 
        ref={qrRef} 
        className="flex items-center justify-center w-full [&_canvas]:max-w-full [&_canvas]:h-auto! [&_svg]:max-w-full [&_svg]:h-auto! [&_svg]:w-full"
        style={{ maxWidth: '100%' }}
      />
    </div>
  );
}

export default memo(QRPreview);

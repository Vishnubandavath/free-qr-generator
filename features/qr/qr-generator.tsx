'use client';

import { useState, useCallback } from 'react';
import { QRType, QRConfig } from '@/types/qr';
import { formatQRData } from '@/utils/formatters';
import QRTypeSelector from './qr-type-selector';
import QRControls from './qr-controls';
import QRCustomization from './qr-customization';
import QRPreview from './qr-preview';
import QRActions from './qr-actions';
import QRHistory, { HistoryItem } from './qr-history';

interface CustomizationState {
  dotStyle: 'square' | 'dots' | 'rounded' | 'diamond' | 'classy';
  eyeStyle: 'square' | 'circle' | 'rounded';
  foregroundColor: string;
  backgroundColor: string;
  width: number;
  height: number;
  margin: number;
  errorCorrection: 'L' | 'M' | 'Q' | 'H';
  logo: string | null;
}

export default function QRGenerator({ defaultType }: { defaultType?: QRType }) {
  const [qrType, setQrType] = useState<QRType>(defaultType || 'url');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [customization, setCustomization] = useState<CustomizationState>({
    dotStyle: 'square',
    eyeStyle: 'square',
    foregroundColor: '#000000',
    backgroundColor: '#ffffff',
    width: 400,
    height: 400,
    margin: 10,
    errorCorrection: 'M',
    logo: null,
  });

  const handleDataChange = useCallback((data: Record<string, string>) => {
    setFormData(data);
  }, []);

  const handleCustomize = useCallback((config: Partial<CustomizationState>) => {
    setCustomization((prev) => ({ ...prev, ...config }));
  }, []);

  const handleDownload = async (format: 'svg' | 'png' | 'pdf' | 'webp', size?: number) => {
    const { downloadQR } = await import('@/lib/qr-generator');
    await downloadQR(format as any, `free-qr-generator-${qrType}`, size);
    
    // Fire custom event to trigger saving this configuration into local storage history
    setTimeout(() => {
      window.dispatchEvent(new Event('vsnexos-save-qr-history'));
    }, 150);
  };

  const handleLoadQR = useCallback((type: QRType, data: Record<string, string>, config: HistoryItem['customization']) => {
    setQrType(type);
    setFormData(data);
    setCustomization(config);
  }, []);

  const handleApplyStyle = useCallback((config: HistoryItem['customization']) => {
    setCustomization(config);
  }, []);

  const handleReset = () => {
    setQrType('url');
    setFormData({});
    setCustomization({
      dotStyle: 'square',
      eyeStyle: 'square',
      foregroundColor: '#000000',
      backgroundColor: '#ffffff',
      width: 400,
      height: 400,
      margin: 10,
      errorCorrection: 'M',
      logo: null,
    });
  };

  const qrData = formatQRData(qrType, formData);

  return (
    <div id="generator" className="grid gap-6 lg:grid-cols-12">
      {/* Left Column - Controls */}
      <div className="space-y-6 lg:col-span-7">
        <div className="glass-panel rounded-3xl p-6 lg:p-8 space-y-8 lg:space-y-10 border border-slate-200/60 shadow-sm">
          <div>
            <h3 className="mb-5 text-sm sm:text-base font-bold tracking-tight text-slate-900 uppercase flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-black">1</span>
              Select QR Type
            </h3>
            <QRTypeSelector selectedType={qrType} onSelect={setQrType} />
          </div>

          <div className="h-px bg-slate-200/60 w-full" />

          <div>
            <h3 className="mb-5 text-sm sm:text-base font-bold tracking-tight text-slate-900 uppercase flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-black">2</span>
              Enter Content
            </h3>
            <QRControls qrType={qrType} onDataChange={handleDataChange} />
          </div>

          <div className="h-px bg-slate-200/60 w-full" />

          <div>
            <h3 className="mb-5 text-sm sm:text-base font-bold tracking-tight text-slate-900 uppercase flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-black">3</span>
              Customize Design
            </h3>
            <QRCustomization customization={customization} onCustomize={handleCustomize} />
          </div>
        </div>
      </div>

      {/* Right Column - Preview & Actions */}
      <div className="space-y-6 lg:col-span-5">
        <div className="sticky top-20 lg:top-24 space-y-6">
          <div className="glass-panel rounded-3xl p-6 lg:p-8 flex flex-col items-center border border-slate-200/80 shadow-xl shadow-slate-200/50 bg-white/80">
            <h3 className="mb-6 text-xs sm:text-sm font-extrabold tracking-widest text-slate-400 uppercase text-center w-full">
              Live Preview
            </h3>
            
            <div className="w-full max-w-[340px] mx-auto mb-8">
              <QRPreview qrConfig={customization} qrData={qrData} type={qrType} />
            </div>
            
            <div className="w-full border-t border-slate-200/60 pt-6">
              <QRActions onDownload={handleDownload} onReset={handleReset} qrData={qrData} />
            </div>
          </div>

          <QRHistory
            currentStyle={customization}
            currentType={qrType}
            currentFormData={formData}
            currentDataString={qrData}
            onLoadQR={handleLoadQR}
            onApplyStyle={handleApplyStyle}
          />
        </div>
      </div>
    </div>
  );
}

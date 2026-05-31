'use client';

import { memo, useState } from 'react';
import { Download, Printer, Copy, RotateCcw, Share, FileText, Check } from 'lucide-react';

interface QRActionsProps {
  onDownload: (format: 'png' | 'svg' | 'webp' | 'pdf', size?: number) => void;
  onReset: () => void;
  qrData?: string;
}

function QRActions({ onDownload, onReset, qrData = '' }: QRActionsProps) {
  const [copiedData, setCopiedData] = useState(false);
  const [exportSize, setExportSize] = useState<number>(500); // Default resolution

  const handlePrint = () => {
    window.print();
  };

  const handleCopyImage = async () => {
    try {
      const canvas = document.querySelector('canvas');
      if (canvas) {
        canvas.toBlob(async (blob) => {
          if (blob) {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob }),
            ]);
            alert('QR code image copied to clipboard!');
          }
        });
      }
    } catch (error) {
      console.error('Error copying QR code:', error);
      alert('Failed to copy QR code image');
    }
  };

  const handleCopyRawData = () => {
    if (!qrData) return;
    navigator.clipboard.writeText(qrData);
    setCopiedData(true);
    setTimeout(() => setCopiedData(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        const canvas = document.querySelector('canvas');
        if (canvas) {
          canvas.toBlob(async (blob) => {
            if (blob) {
              const file = new File([blob], 'qr-code.png', { type: 'image/png' });
              await navigator.share({
                title: 'QR Code',
                text: 'Check out this QR code generated with VSNEXOS QR Generator',
                files: [file],
              });
            }
          });
        }
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      alert('Sharing is not supported on this device');
    }
  };

  return (
    <div className="space-y-5">
      {/* Primary Export & Resolution */}
      <div className="space-y-3">
        <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
          Export Settings
        </label>
        <div className="flex gap-2">
          <select
            value={exportSize}
            onChange={(e) => setExportSize(Number(e.target.value))}
            className="flex-1 px-3 py-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-300 focus:ring-1 focus:ring-indigo-500 cursor-pointer transition-all"
          >
            <option value={500}>Standard (500px)</option>
            <option value={1000}>High (1000px)</option>
            <option value={2000}>Ultra (2000px)</option>
            <option value={3000}>Print (3000px)</option>
          </select>

          <button
            onClick={() => onDownload('png', exportSize)}
            className="flex-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition-all hover:shadow-lg hover:shadow-indigo-500/40 active:scale-95 hover:-translate-y-0.5 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download PNG
          </button>
        </div>
      </div>

      {/* Secondary Vector Exports */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => onDownload('svg', exportSize)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-2 py-2.5 text-[11px] font-bold text-slate-600 transition-all hover:border-indigo-200 hover:text-indigo-600 active:scale-95 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          SVG
        </button>
        <button
          onClick={() => onDownload('webp', exportSize)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-2 py-2.5 text-[11px] font-bold text-slate-600 transition-all hover:border-indigo-200 hover:text-indigo-600 active:scale-95 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          WEBP
        </button>
        <button
          onClick={() => onDownload('pdf', exportSize)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-2 py-2.5 text-[11px] font-bold text-slate-600 transition-all hover:border-indigo-200 hover:text-indigo-600 active:scale-95 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          PDF
        </button>
      </div>

      {/* Utilities */}
      <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-100">
        <button
          onClick={handlePrint}
          className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-transparent hover:bg-slate-50 px-1 py-2 text-[10px] font-bold text-slate-500 transition-all hover:text-indigo-600 active:scale-95 cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          Print
        </button>
        <button
          onClick={handleCopyImage}
          className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-transparent hover:bg-slate-50 px-1 py-2 text-[10px] font-bold text-slate-500 transition-all hover:text-indigo-600 active:scale-95 cursor-pointer"
          title="Copy Image"
        >
          <Copy className="h-4 w-4" />
          Copy
        </button>
        <button
          onClick={handleShare}
          className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-transparent hover:bg-slate-50 px-1 py-2 text-[10px] font-bold text-slate-500 transition-all hover:text-indigo-600 active:scale-95 cursor-pointer"
        >
          <Share className="h-4 w-4" />
          Share
        </button>
        <button
          onClick={onReset}
          className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-transparent hover:bg-pink-50 px-1 py-2 text-[10px] font-bold text-slate-500 transition-all hover:text-pink-600 active:scale-95 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
      </div>
    </div>
  );
}

export default memo(QRActions);

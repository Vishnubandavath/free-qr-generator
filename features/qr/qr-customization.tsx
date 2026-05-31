'use client';

import { memo } from 'react';
import { Upload, X } from 'lucide-react';
import { validateFileSize, validateFileType } from '@/utils/sanitize';

interface QRCustomizationProps {
  customization: {
    dotStyle: 'square' | 'dots' | 'rounded' | 'diamond' | 'classy';
    eyeStyle: 'square' | 'circle' | 'rounded';
    foregroundColor: string;
    backgroundColor: string;
    width: number;
    height: number;
    margin: number;
    errorCorrection: 'L' | 'M' | 'Q' | 'H';
    logo: string | null;
  };
  onCustomize: (config: Partial<QRCustomizationProps['customization']>) => void;
}

const COLOR_PRESETS = [
  '#000000', '#2563eb', '#16a34a', '#dc2626', '#9333ea', '#ea580c',
];

const DOT_STYLES: { value: QRCustomizationProps['customization']['dotStyle']; label: string }[] = [
  { value: 'square', label: 'Square' },
  { value: 'dots', label: 'Dots' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'classy', label: 'Classy' },
];

const EYE_STYLES: { value: QRCustomizationProps['customization']['eyeStyle']; label: string }[] = [
  { value: 'square', label: 'Square' },
  { value: 'circle', label: 'Circle' },
  { value: 'rounded', label: 'Rounded' },
];

function QRCustomization({ customization, onCustomize }: QRCustomizationProps) {

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!validateFileType(file)) {
        alert('Please upload a valid image file (PNG, JPG, SVG)');
        return;
      }
      if (!validateFileSize(file, 2)) {
        alert('File size must be less than 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onCustomize({ logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    onCustomize({ logo: null });
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Dot Style */}
      <div>
        <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200">Dot Style</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
          {DOT_STYLES.map((style) => (
            <button
              key={style.value}
              onClick={() => onCustomize({ dotStyle: style.value })}
              className={`rounded-xl border px-2 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold transition-all min-h-[38px] sm:min-h-[44px] ${
                customization.dotStyle === style.value
                  ? 'border-transparent bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-md shadow-indigo-500/20'
                  : 'border-slate-200 bg-white/50 text-slate-600 hover:border-indigo-300 hover:bg-white hover:text-indigo-600'
              }`}
            >
              {style.label}
            </button>
          ))}
        </div>
      </div>

      {/* Eye Style */}
      <div>
        <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200">Eye Style</label>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {EYE_STYLES.map((style) => (
            <button
              key={style.value}
              onClick={() => onCustomize({ eyeStyle: style.value })}
              className={`rounded-xl border px-2 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold transition-all min-h-[38px] sm:min-h-[44px] ${
                customization.eyeStyle === style.value
                  ? 'border-transparent bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-md shadow-indigo-500/20'
                  : 'border-slate-200 bg-white/50 text-slate-600 hover:border-indigo-300 hover:bg-white hover:text-indigo-600'
              }`}
            >
              {style.label}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200">Color</label>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {COLOR_PRESETS.map((color) => (
            <button
              key={color}
              onClick={() => onCustomize({ foregroundColor: color })}
              className={`h-8 w-8 sm:h-9 sm:w-9 rounded-md border-2 transition-all ${
                customization.foregroundColor === color ? 'border-black scale-110 shadow-xs' : 'border-gray-300 hover:scale-105'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
          <input
            type="color"
            value={customization.foregroundColor}
            onChange={(e) => onCustomize({ foregroundColor: e.target.value })}
            className="h-8 w-8 sm:h-9 sm:w-9 cursor-pointer rounded-md border border-gray-300"
          />
        </div>
      </div>

      {/* Background */}
      <div>
        <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200">Background</label>
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          <button
            onClick={() => onCustomize({ backgroundColor: '#ffffff' })}
            className={`rounded-xl border px-2 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold transition-all min-h-[38px] sm:min-h-[44px] ${
              customization.backgroundColor === '#ffffff'
                ? 'border-transparent bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-md shadow-indigo-500/20'
                : 'border-slate-200 bg-white/50 text-slate-600 hover:border-indigo-300 hover:bg-white hover:text-indigo-600'
            }`}
          >
            White
          </button>
          <button
            onClick={() => onCustomize({ backgroundColor: '#00000000' })}
            className={`rounded-xl border px-2 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold transition-all min-h-[38px] sm:min-h-[44px] ${
              customization.backgroundColor === '#00000000'
                ? 'border-transparent bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-md shadow-indigo-500/20'
                : 'border-slate-200 bg-white/50 text-slate-600 hover:border-indigo-300 hover:bg-white hover:text-indigo-600'
            }`}
          >
            Transparent
          </button>
        </div>
      </div>

      {/* Logo Upload */}
      <div>
        <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200">Logo (Optional)</label>
        {customization.logo ? (
          <div className="relative inline-block">
            <img
              src={customization.logo}
              alt="Logo"
              className="h-14 w-14 sm:h-16 sm:w-16 rounded-lg border border-gray-200 object-contain shadow-xs"
            />
            <button
              onClick={removeLogo}
              className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow-xs hover:bg-red-600"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-gray-300 px-3 py-5 sm:px-4 sm:py-6 transition-all hover:border-gray-400 hover:bg-gray-50">
            <Upload className="h-5 w-5 sm:h-6 sm:w-6 text-gray-400" />
            <span className="mt-1.5 text-[10px] sm:text-xs font-medium text-gray-600">Upload Logo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
          </label>
        )}
      </div>

      {/* Size Slider */}
      <div>
        <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200">
          Size: {customization.width}px
        </label>
        <input
          type="range"
          min="200"
          max="1000"
          step="50"
          value={customization.width}
          onChange={(e) => onCustomize({ width: parseInt(e.target.value), height: parseInt(e.target.value) })}
          className="w-full h-1.5 sm:h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
        />
      </div>

      {/* Margin Slider */}
      <div>
        <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200">
          Margin: {customization.margin}px
        </label>
        <input
          type="range"
          min="0"
          max="50"
          step="5"
          value={customization.margin}
          onChange={(e) => onCustomize({ margin: parseInt(e.target.value) })}
          className="w-full h-1.5 sm:h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
        />
      </div>

      {/* Error Correction */}
      <div>
        <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-200">Error Correction</label>
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {(['L', 'M', 'Q', 'H'] as const).map((level) => (
            <button
              key={level}
              onClick={() => onCustomize({ errorCorrection: level })}
              className={`rounded-xl border px-2 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold transition-all min-h-[38px] sm:min-h-[44px] ${
                customization.errorCorrection === level
                  ? 'border-transparent bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-md shadow-indigo-500/20'
                  : 'border-slate-200 bg-white/50 text-slate-600 hover:border-indigo-300 hover:bg-white hover:text-indigo-600'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default memo(QRCustomization);

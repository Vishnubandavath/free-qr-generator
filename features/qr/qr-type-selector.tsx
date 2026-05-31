'use client';

import { memo } from 'react';
import { QR_TYPES, QRType } from '@/types/qr';

interface QRTypeSelectorProps {
  selectedType: QRType;
  onSelect: (type: QRType) => void;
}

function QRTypeSelector({ selectedType, onSelect }: QRTypeSelectorProps) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-12 gap-2 sm:gap-2.5">
      {QR_TYPES.map((type) => {
        const IconComponent = type.icon;
        return (
          <button
            key={type.value}
            onClick={() => onSelect(type.value)}
            className={`group flex flex-col items-center justify-center gap-2 rounded-xl border p-3 min-h-[64px] sm:min-h-[72px] transition-all duration-300 ${
              selectedType === type.value
                ? 'border-transparent bg-gradient-to-br from-indigo-500 to-pink-500 text-white shadow-lg shadow-indigo-500/30 scale-105'
                : 'border-slate-200 bg-white/50 text-slate-600 hover:border-indigo-300 hover:bg-white hover:text-indigo-600 hover:shadow-md'
            }`}
          >
            <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[10px] sm:text-xs font-semibold leading-tight">{type.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default memo(QRTypeSelector);

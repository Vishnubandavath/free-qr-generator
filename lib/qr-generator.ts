import QRCodeStyling from 'qr-code-styling';
import type { Options } from 'qr-code-styling/lib/types';
import { QRConfig } from '@/types/qr';

let qrInstance: QRCodeStyling | null = null;
let lastOptions: Options | null = null;

export function createQRInstance(config: QRConfig): QRCodeStyling {
  const options: Options = {
    width: config.width || 300,
    height: config.height || 300,
    type: 'canvas' as const,
    data: config.data,
    margin: config.margin || 10,
    qrOptions: {
      errorCorrectionLevel: config.errorCorrection || 'M',
    },
    dotsOptions: {
      type: config.dotStyle === 'diamond' ? 'square' : config.dotStyle || 'square',
      color: config.foregroundColor || '#000000',
      gradient: config.gradient
        ? {
            type: config.gradient.type,
            rotation: 0,
            colorStops: config.gradient.colorStops.map((color, index) => ({
              offset: index / (config.gradient!.colorStops.length - 1),
              color,
            })),
          }
        : undefined,
    },
    backgroundOptions: {
      color: config.backgroundColor || '#ffffff',
    },
    image: config.logo || undefined,
    imageOptions: {
      crossOrigin: 'anonymous' as const,
      margin: config.logoSize || 10,
      imageSize: config.logo ? 0.4 : 0,
    },
    cornersSquareOptions: {
      type:
        config.eyeStyle === 'rounded'
          ? 'extra-rounded'
          : config.eyeStyle === 'circle'
            ? 'dot'
            : config.eyeStyle || 'square',
      color: config.foregroundColor || '#000000',
    },
    cornersDotOptions: {
      type: config.eyeStyle === 'circle' ? 'dot' : 'square',
      color: config.foregroundColor || '#000000',
    },
  };

  if (qrInstance) {
    // Only update if options actually changed to prevent unnecessary re-renders
    const optionsStr = JSON.stringify(options);
    const lastOptionsStr = JSON.stringify(lastOptions);
    
    if (optionsStr !== lastOptionsStr) {
      qrInstance.update(options);
      lastOptions = options;
    }
  } else {
    qrInstance = new QRCodeStyling(options);
    lastOptions = options;
  }

  return qrInstance;
}

export async function downloadQR(
  format: 'png' | 'svg' | 'webp' | 'pdf',
  fileName: string = 'qr-code',
  size?: number
): Promise<void> {
  if (!qrInstance) return;

  const originalWidth = lastOptions?.width || 400;
  const originalHeight = lastOptions?.height || 400;

  try {
    if (size) {
      qrInstance.update({
        width: size,
        height: size,
      });
    }

    if (format === 'png') {
      await qrInstance.download({ name: fileName, extension: 'png' });
    } else if (format === 'svg') {
      await qrInstance.download({ name: fileName, extension: 'svg' });
    } else if (format === 'webp') {
      await qrInstance.download({ name: fileName, extension: 'webp' });
    } else if (format === 'pdf') {
      const { jsPDF } = await import('jspdf');
      // Get raw PNG data of QR code only
      const rawData = await qrInstance.getRawData('png');
      if (rawData) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const imgData = reader.result as string;
          // Create PDF sized to fit the QR code perfectly
          const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
          });
          const pageWidth = pdf.internal.pageSize.getWidth();
          const pageHeight = pdf.internal.pageSize.getHeight();
          // QR code takes up 70% of page width for better visibility
          const qrSize = Math.min(pageWidth * 0.7, pageHeight * 0.7);
          const x = (pageWidth - qrSize) / 2;
          const y = (pageHeight - qrSize) / 2;
          // Add white background
          pdf.setFillColor(255, 255, 255);
          pdf.rect(0, 0, pageWidth, pageHeight, 'F');
          // Add only the QR code image
          pdf.addImage(imgData, 'PNG', x, y, qrSize, qrSize);
          pdf.save(`${fileName}.pdf`);
        };
        const qrBlob = rawData instanceof Blob
          ? rawData
          : new Blob([Uint8Array.from(rawData).buffer]);
        reader.readAsDataURL(qrBlob);
      }
    }

    // Revert size back to original
    if (size) {
      qrInstance.update({
        width: originalWidth,
        height: originalHeight,
      });
    }
  } catch (error) {
    console.error('Error downloading QR:', error);
    // Ensure we revert even on error
    if (size) {
      try {
        qrInstance.update({
          width: originalWidth,
          height: originalHeight,
        });
      } catch (err) {
        console.error('Error reverting QR size:', err);
      }
    }
  }
}

export function resetQRInstance(): void {
  qrInstance = null;
  lastOptions = null;
}

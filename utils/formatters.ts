export function formatWiFiData(data: { ssid: string; password: string; encryption: string }): string {
  return `WIFI:T:${data.encryption};S:${data.ssid};P:${data.password};;`;
}

export function formatEmailData(data: { email: string; subject?: string; body?: string }): string {
  const subject = data.subject ? `&subject=${encodeURIComponent(data.subject)}` : '';
  const body = data.body ? `&body=${encodeURIComponent(data.body)}` : '';
  return `mailto:${data.email}?subject=${subject}${body}`;
}

export function formatPhoneData(phone: string): string {
  return `tel:${phone}`;
}

export function formatSMSData(data: { phone: string; message?: string }): string {
  const message = data.message ? `&body=${encodeURIComponent(data.message)}` : '';
  return `sms:${data.phone}?body=${message}`;
}

export function formatWhatsAppData(data: { phone?: string; message?: string }): string {
  const phone = data.phone || '';
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const message = data.message ? `&text=${encodeURIComponent(data.message)}` : '';
  return `https://wa.me/${cleanPhone}?text=${message}`;
}

export function formatVCardData(data: {
  firstName: string;
  lastName?: string;
  phone?: string;
  email?: string;
  company?: string;
  website?: string;
  address?: string;
}): string {
  return `BEGIN:VCARD
VERSION:3.0
N:${data.lastName || ''};${data.firstName}
FN:${data.firstName} ${data.lastName || ''}
${data.company ? `ORG:${data.company}\n` : ''}${data.phone ? `TEL:${data.phone}\n` : ''}${data.email ? `EMAIL:${data.email}\n` : ''}${data.website ? `URL:${data.website}\n` : ''}${data.address ? `ADR:${data.address}\n` : ''}END:VCARD`;
}

export function formatMapsData(data: { latitude: string; longitude: string; label?: string }): string {
  return `https://www.google.com/maps?q=${data.latitude},${data.longitude}`;
}

export function formatEventData(data: {
  title?: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  description?: string;
}): string {
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '';
    try {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    } catch (e) {
      return '';
    }
  };

  if (!data || !data.title || !data.startDate || !data.endDate) {
    return '';
  }

  return `BEGIN:VEVENT
SUMMARY:${data.title}
DTSTART:${formatDate(data.startDate)}
DTEND:${formatDate(data.endDate)}
${data.location ? `LOCATION:${data.location}\n` : ''}${data.description ? `DESCRIPTION:${data.description}\n` : ''}END:VEVENT`;
}

export function formatPaymentData(data: { upiId: string; amount?: string; description?: string }): string {
  const amount = data.amount ? `&am=${data.amount}` : '';
  const description = data.description ? `&tn=${encodeURIComponent(data.description)}` : '';
  return `upi://pay?pa=${data.upiId}${amount}${description}`;
}

export function formatQRData(type: string, data: any): string {
  switch (type) {
    case 'url':
      return data.url;
    case 'text':
      return data.text;
    case 'wifi':
      return formatWiFiData(data);
    case 'email':
      return formatEmailData(data);
    case 'phone':
      return formatPhoneData(data.phone);
    case 'sms':
      return formatSMSData(data);
    case 'whatsapp':
      return formatWhatsAppData(data);
    case 'vcard':
      return formatVCardData(data);
    case 'maps':
      return formatMapsData(data);
    case 'event':
      return formatEventData(data);
    case 'social':
      return data.url;
    case 'payment':
      return formatPaymentData(data);
    default:
      return String(data);
  }
}

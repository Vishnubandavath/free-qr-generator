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

type QRFormData = Record<string, string | undefined>;

export function formatQRData(type: string, data: QRFormData): string {
  switch (type) {
    case 'url':
      return data.url || '';
    case 'text':
      return data.text || '';
    case 'wifi':
      return formatWiFiData({
        ssid: data.ssid || '',
        password: data.password || '',
        encryption: data.encryption || 'WPA',
      });
    case 'email':
      return formatEmailData({ email: data.email || '', subject: data.subject, body: data.body });
    case 'phone':
      return formatPhoneData(data.phone || '');
    case 'sms':
      return formatSMSData({ phone: data.phone || '', message: data.message });
    case 'whatsapp':
      return formatWhatsAppData({ phone: data.phone, message: data.message });
    case 'vcard':
      return formatVCardData({
        firstName: data.firstName || '',
        lastName: data.lastName,
        phone: data.phone,
        email: data.email,
        company: data.company,
        website: data.website,
        address: data.address,
      });
    case 'maps':
      return formatMapsData({ latitude: data.latitude || '', longitude: data.longitude || '', label: data.label });
    case 'event':
      return formatEventData({
        title: data.title,
        startDate: data.startDate,
        endDate: data.endDate,
        location: data.location,
        description: data.description,
      });
    case 'social':
      return data.url || '';
    case 'payment':
      return formatPaymentData({ upiId: data.upiId || '', amount: data.amount, description: data.description });
    default:
      return String(data);
  }
}

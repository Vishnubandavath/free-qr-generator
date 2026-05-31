import { LucideIcon, Link, FileText, Wifi, Mail, Phone, MessageSquare, Users, User, MapPin, Calendar, Globe, CreditCard } from 'lucide-react';

export type QRType = 
  | 'url' 
  | 'text' 
  | 'wifi' 
  | 'email' 
  | 'phone' 
  | 'sms' 
  | 'whatsapp' 
  | 'vcard' 
  | 'maps' 
  | 'event' 
  | 'social' 
  | 'payment';

export interface QRConfig {
  type: QRType;
  data: string;
  width?: number;
  height?: number;
  margin?: number;
  errorCorrection?: 'L' | 'M' | 'Q' | 'H';
  dotStyle?: 'square' | 'dots' | 'rounded' | 'diamond' | 'classy';
  eyeStyle?: 'square' | 'circle' | 'rounded';
  foregroundColor?: string;
  backgroundColor?: string;
  gradient?: { type: 'linear' | 'radial'; colorStops: string[] };
  logo?: string | null;
  logoSize?: number;
}

export interface QRTypeOption {
  value: QRType;
  label: string;
  icon: LucideIcon;
  description: string;
}

export const QR_TYPES: QRTypeOption[] = [
  { value: 'url', label: 'URL', icon: Link, description: 'Link to any website' },
  { value: 'text', label: 'Text', icon: FileText, description: 'Plain text message' },
  { value: 'wifi', label: 'WiFi', icon: Wifi, description: 'Connect to WiFi network' },
  { value: 'email', label: 'Email', icon: Mail, description: 'Send an email' },
  { value: 'phone', label: 'Phone', icon: Phone, description: 'Call a phone number' },
  { value: 'sms', label: 'SMS', icon: MessageSquare, description: 'Send SMS message' },
  { value: 'whatsapp', label: 'WhatsApp', icon: Users, description: 'Open WhatsApp chat' },
  { value: 'vcard', label: 'vCard', icon: User, description: 'Contact information' },
  { value: 'maps', label: 'Maps', icon: MapPin, description: 'Google Maps location' },
  { value: 'event', label: 'Event', icon: Calendar, description: 'Calendar event' },
  { value: 'social', label: 'Social', icon: Globe, description: 'Social media profile' },
  { value: 'payment', label: 'Payment', icon: CreditCard, description: 'Payment link or UPI' },
];

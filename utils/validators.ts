import { z } from 'zod';
import type { FieldValues } from 'react-hook-form';

export const urlSchema = z.object({
  url: z.string().url('Please enter a valid URL'),
});

export const textSchema = z.object({
  text: z.string().min(1, 'Text is required'),
});

export const wifiSchema = z.object({
  ssid: z.string().min(1, 'Network name is required'),
  password: z.string().min(1, 'Password is required'),
  encryption: z.enum(['WPA', 'WEP', 'nopass']),
  hidden: z.boolean().optional(),
});

export const emailSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  subject: z.string().optional(),
  body: z.string().optional(),
});

export const phoneSchema = z.object({
  phone: z.string().min(1, 'Phone number is required'),
});

export const smsSchema = z.object({
  phone: z.string().min(1, 'Phone number is required'),
  message: z.string().optional(),
});

export const whatsappSchema = z.object({
  phone: z.string().min(1, 'Phone number is required'),
  message: z.string().optional(),
});

export const vcardSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  company: z.string().optional(),
  website: z.string().optional(),
  address: z.string().optional(),
});

export const mapsSchema = z.object({
  latitude: z.string().min(1, 'Latitude is required'),
  longitude: z.string().min(1, 'Longitude is required'),
  label: z.string().optional(),
});

export const eventSchema = z.object({
  title: z.string().min(1, 'Event title is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  location: z.string().optional(),
  description: z.string().optional(),
});

export const socialSchema = z.object({
  platform: z.string().min(1, 'Platform is required'),
  url: z.string().url('Please enter a valid URL'),
});

export const paymentSchema = z.object({
  upiId: z.string().min(1, 'UPI ID is required'),
  amount: z.string().optional(),
  description: z.string().optional(),
});

export const schemas: Record<string, z.ZodType<unknown, FieldValues>> = {
  url: urlSchema,
  text: textSchema,
  wifi: wifiSchema,
  email: emailSchema,
  phone: phoneSchema,
  sms: smsSchema,
  whatsapp: whatsappSchema,
  vcard: vcardSchema,
  maps: mapsSchema,
  event: eventSchema,
  social: socialSchema,
  payment: paymentSchema,
};

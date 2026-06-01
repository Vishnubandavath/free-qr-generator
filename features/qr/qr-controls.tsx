'use client';

import { memo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { QRType } from '@/types/qr';
import { schemas } from '@/utils/validators';
import { useEffect } from 'react';
import { inputClass, labelClass, errorClass } from '@/lib/utils';

interface QRControlsProps {
  qrType: QRType;
  onDataChange: (data: Record<string, string>) => void;
}

function QRControls({ qrType, onDataChange }: QRControlsProps) {
  const schema = schemas[qrType];
  const {
    register,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: getDefaultValues(qrType) as Record<string, string>,
  });

  const formData = watch();

  useEffect(() => {
    // Debounce form data updates to prevent excessive re-renders
    const timeoutId = setTimeout(() => {
      onDataChange(formData);
    }, 200);

    return () => clearTimeout(timeoutId);
  }, [formData, onDataChange]);

  return (
    <div className="space-y-4">
      {qrType === 'url' && (
        <div>
          <label className={labelClass}>Website URL</label>
          <input
            {...register('url')}
            type="url"
            placeholder="https://example.com"
            className={inputClass}
          />
          {errors.url && <p className={errorClass}>{errors.url.message as string}</p>}
        </div>
      )}

      {qrType === 'text' && (
        <div>
          <label className={labelClass}>Text Content</label>
          <textarea
            {...register('text')}
            rows={4}
            placeholder="Enter your text here"
            className={`${inputClass} resize-none`}
          />
          {errors.text && <p className={errorClass}>{errors.text.message as string}</p>}
        </div>
      )}

      {qrType === 'wifi' && (
        <>
          <div>
            <label className={labelClass}>Network Name (SSID)</label>
            <input
              {...register('ssid')}
              type="text"
              placeholder="WiFi Network Name"
              className={inputClass}
            />
            {errors.ssid && <p className={errorClass}>{errors.ssid.message as string}</p>}
          </div>
          <div>
            <label className={labelClass}>Password</label>
            <input
              {...register('password')}
              type="text"
              placeholder="WiFi Password"
              className={inputClass}
            />
            {errors.password && <p className={errorClass}>{errors.password.message as string}</p>}
          </div>
          <div>
            <label className={labelClass}>Encryption</label>
            <select
              {...register('encryption')}
              className={inputClass}
            >
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">No Password</option>
            </select>
          </div>
        </>
      )}

      {qrType === 'email' && (
        <>
          <div>
            <label className={labelClass}>Email Address</label>
            <input
              {...register('email')}
              type="email"
              placeholder="example@email.com"
              className={inputClass}
            />
            {errors.email && <p className={errorClass}>{errors.email.message as string}</p>}
          </div>
          <div>
            <label className={labelClass}>Subject (Optional)</label>
            <input
              {...register('subject')}
              type="text"
              placeholder="Email subject"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Body (Optional)</label>
            <textarea
              {...register('body')}
              rows={3}
              placeholder="Email body"
              className={`${inputClass} resize-none`}
            />
          </div>
        </>
      )}

      {qrType === 'phone' && (
        <div>
          <label className={labelClass}>Phone Number</label>
          <input
            {...register('phone')}
            type="tel"
            placeholder="+1234567890"
            className={inputClass}
          />
          {errors.phone && <p className={errorClass}>{errors.phone.message as string}</p>}
        </div>
      )}

      {qrType === 'sms' && (
        <>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input
              {...register('phone')}
              type="tel"
              placeholder="+1234567890"
              className={inputClass}
            />
            {errors.phone && <p className={errorClass}>{errors.phone.message as string}</p>}
          </div>
          <div>
            <label className={labelClass}>Message (Optional)</label>
            <textarea
              {...register('message')}
              rows={3}
              placeholder="SMS message"
              className={`${inputClass} resize-none`}
            />
          </div>
        </>
      )}

      {qrType === 'whatsapp' && (
        <>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input
              {...register('phone')}
              type="tel"
              placeholder="+1234567890"
              className={inputClass}
            />
            {errors.phone && <p className={errorClass}>{errors.phone.message as string}</p>}
          </div>
          <div>
            <label className={labelClass}>Message (Optional)</label>
            <textarea
              {...register('message')}
              rows={3}
              placeholder="WhatsApp message"
              className={`${inputClass} resize-none`}
            />
          </div>
        </>
      )}

      {qrType === 'vcard' && (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass}>First Name</label>
              <input
                {...register('firstName')}
                type="text"
                placeholder="John"
                className={inputClass}
              />
              {errors.firstName && <p className={errorClass}>{errors.firstName.message as string}</p>}
            </div>
            <div>
              <label className={labelClass}>Last Name (Optional)</label>
              <input
                {...register('lastName')}
                type="text"
                placeholder="Doe"
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input
              {...register('phone')}
              type="tel"
              placeholder="+1234567890"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              {...register('email')}
              type="email"
              placeholder="john@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Company (Optional)</label>
            <input
              {...register('company')}
              type="text"
              placeholder="Company name"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Website (Optional)</label>
            <input
              {...register('website')}
              type="url"
              placeholder="https://example.com"
              className={inputClass}
            />
          </div>
        </>
      )}

      {qrType === 'maps' && (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Latitude</label>
              <input
                {...register('latitude')}
                type="text"
                placeholder="40.7128"
                className={inputClass}
              />
              {errors.latitude && <p className={errorClass}>{errors.latitude.message as string}</p>}
            </div>
            <div>
              <label className={labelClass}>Longitude</label>
              <input
                {...register('longitude')}
                type="text"
                placeholder="-74.0060"
                className={inputClass}
              />
              {errors.longitude && <p className={errorClass}>{errors.longitude.message as string}</p>}
            </div>
          </div>
          <div>
            <label className={labelClass}>Label (Optional)</label>
            <input
              {...register('label')}
              type="text"
              placeholder="Location name"
              className={inputClass}
            />
          </div>
        </>
      )}

      {qrType === 'event' && (
        <>
          <div>
            <label className={labelClass}>Event Title</label>
            <input
              {...register('title')}
              type="text"
              placeholder="Event name"
              className={inputClass}
            />
            {errors.title && <p className={errorClass}>{errors.title.message as string}</p>}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Start Date</label>
              <input
                {...register('startDate')}
                type="datetime-local"
                className={inputClass}
              />
              {errors.startDate && <p className={errorClass}>{errors.startDate.message as string}</p>}
            </div>
            <div>
              <label className={labelClass}>End Date</label>
              <input
                {...register('endDate')}
                type="datetime-local"
                className={inputClass}
              />
              {errors.endDate && <p className={errorClass}>{errors.endDate.message as string}</p>}
            </div>
          </div>
          <div>
            <label className={labelClass}>Location (Optional)</label>
            <input
              {...register('location')}
              type="text"
              placeholder="Event location"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Description (Optional)</label>
            <textarea
              {...register('description')}
              rows={3}
              placeholder="Event description"
              className={`${inputClass} resize-none`}
            />
          </div>
        </>
      )}

      {qrType === 'social' && (
        <>
          <div>
            <label className={labelClass}>Platform</label>
            <input
              {...register('platform')}
              type="text"
              placeholder="Instagram, Twitter, Facebook, etc."
              className={inputClass}
            />
            {errors.platform && <p className={errorClass}>{errors.platform.message as string}</p>}
          </div>
          <div>
            <label className={labelClass}>Profile URL</label>
            <input
              {...register('url')}
              type="url"
              placeholder="https://instagram.com/username"
              className={inputClass}
            />
            {errors.url && <p className={errorClass}>{errors.url.message as string}</p>}
          </div>
        </>
      )}

      {qrType === 'payment' && (
        <>
          <div>
            <label className={labelClass}>UPI ID</label>
            <input
              {...register('upiId')}
              type="text"
              placeholder="yourname@upi"
              className={inputClass}
            />
            {errors.upiId && <p className={errorClass}>{errors.upiId.message as string}</p>}
          </div>
          <div>
            <label className={labelClass}>Amount (Optional)</label>
            <input
              {...register('amount')}
              type="text"
              placeholder="100"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Description (Optional)</label>
            <input
              {...register('description')}
              type="text"
              placeholder="Payment for services"
              className={inputClass}
            />
          </div>
        </>
      )}
    </div>
  );
}

function getDefaultValues(qrType: QRType) {
  switch (qrType) {
    case 'url':
      return { url: 'https://free-qr-generator.vsnexos.com' };
    case 'text':
      return { text: '' };
    case 'wifi':
      return { ssid: '', password: '', encryption: 'WPA' };
    case 'email':
      return { email: '', subject: '', body: '' };
    case 'phone':
      return { phone: '' };
    case 'sms':
      return { phone: '', message: '' };
    case 'whatsapp':
      return { phone: '', message: '' };
    case 'vcard':
      return { firstName: '', lastName: '', phone: '', email: '', company: '', website: '' };
    case 'maps':
      return { latitude: '', longitude: '', label: '' };
    case 'event':
      return { title: '', startDate: '', endDate: '', location: '', description: '' };
    case 'social':
      return { platform: '', url: '' };
    case 'payment':
      return { upiId: '', amount: '', description: '' };
    default:
      return {};
  }
}

export default memo(QRControls);

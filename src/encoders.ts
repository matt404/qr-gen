import type {
  QrType,
  FormData,
  UrlData,
  WifiData,
  VCardData,
  EmailData,
  SmsData,
  PlainTextData,
} from './types';

function escapeWifiSpecialChars(value: string): string {
  return value.replace(/([\\;,:"'])/g, '\\$1');
}

export function encodeUrl(data: UrlData): string {
  const url = data.url;
  if (/^(https?:\/\/|ftp:\/\/)/i.test(url)) {
    return url;
  }
  return `https://${url}`;
}

export function encodeWifi(data: WifiData): string {
  const enc = data.encryption;
  const ssid = escapeWifiSpecialChars(data.ssid);
  const pass = escapeWifiSpecialChars(data.password);
  return `WIFI:T:${enc};S:${ssid};P:${pass};;`;
}

export function encodeVCard(data: VCardData): string {
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
  ];

  const fn = [data.firstName, data.lastName].filter(Boolean).join(' ');
  lines.push(`N:${data.lastName};${data.firstName};;;`);
  lines.push(`FN:${fn}`);

  if (data.phone) lines.push(`TEL:${data.phone}`);
  if (data.email) lines.push(`EMAIL:${data.email}`);
  if (data.organization) lines.push(`ORG:${data.organization}`);
  if (data.title) lines.push(`TITLE:${data.title}`);

  lines.push('END:VCARD');
  return lines.join('\n');
}

export function encodeEmail(data: EmailData): string {
  const params: string[] = [];
  if (data.subject) params.push(`subject=${encodeURIComponent(data.subject)}`);
  if (data.body) params.push(`body=${encodeURIComponent(data.body)}`);

  const query = params.length > 0 ? `?${params.join('&')}` : '';
  return `mailto:${data.to}${query}`;
}

export function encodeSms(data: SmsData): string {
  if (data.message) {
    return `smsto:${data.phone}:${data.message}`;
  }
  return `smsto:${data.phone}`;
}

export function encodePlainText(data: PlainTextData): string {
  return data.text;
}

export function encode(type: QrType, data: FormData): string {
  switch (type) {
    case 'url':
      return encodeUrl(data as UrlData);
    case 'wifi':
      return encodeWifi(data as WifiData);
    case 'vcard':
      return encodeVCard(data as VCardData);
    case 'email':
      return encodeEmail(data as EmailData);
    case 'sms':
      return encodeSms(data as SmsData);
    case 'text':
      return encodePlainText(data as PlainTextData);
  }
}

export type QrType = 'url' | 'wifi' | 'vcard' | 'email' | 'sms' | 'text';

export interface UrlData {
  url: string;
}

export interface WifiData {
  ssid: string;
  password: string;
  encryption: 'WPA' | 'WEP' | 'nopass';
}

export interface VCardData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  organization: string;
  title: string;
}

export interface EmailData {
  to: string;
  subject: string;
  body: string;
}

export interface SmsData {
  phone: string;
  message: string;
}

export interface PlainTextData {
  text: string;
}

export type FormData = UrlData | WifiData | VCardData | EmailData | SmsData | PlainTextData;

export type ValidationErrors = Record<string, string>;

export type QrType = 'url' | 'wifi' | 'vcard' | 'email' | 'sms' | 'text' | 'phone' | 'geo' | 'event';

export interface UrlData {
  url: string;
}

export interface WifiData {
  ssid: string;
  password: string;
  encryption: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

export interface VCardData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  organization: string;
  title: string;
  url: string;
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

export interface PhoneData {
  phone: string;
}

export interface GeoData {
  latitude: string;
  longitude: string;
}

export interface EventData {
  title: string;
  location: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
}

export type FormData = UrlData | WifiData | VCardData | EmailData | SmsData | PlainTextData | PhoneData | GeoData | EventData;

export type ValidationErrors = Record<string, string>;

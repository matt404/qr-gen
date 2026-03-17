import type {
  QrType,
  FormData,
  UrlData,
  WifiData,
  VCardData,
  EmailData,
  SmsData,
  PlainTextData,
  ValidationErrors,
} from './types';

const URL_PATTERN = /^(https?:\/\/|ftp:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?(\/\S*)?$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateUrl(data: UrlData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.url || !URL_PATTERN.test(data.url)) {
    errors.url = 'Please enter a valid URL';
  }
  return errors;
}

export function validateWifi(data: WifiData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.ssid || !data.ssid.trim()) {
    errors.ssid = 'Network name is required';
  }
  return errors;
}

export function validateVCard(data: VCardData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.firstName?.trim() && !data.lastName?.trim()) {
    errors.name = 'First name or last name is required';
  }
  return errors;
}

export function validateEmail(data: EmailData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.to || !EMAIL_PATTERN.test(data.to)) {
    errors.to = 'Please enter a valid email address';
  }
  return errors;
}

export function validateSms(data: SmsData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.phone || !data.phone.trim()) {
    errors.phone = 'Phone number is required';
  }
  return errors;
}

export function validatePlainText(data: PlainTextData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.text || !data.text.trim()) {
    errors.text = 'Please enter some text';
  }
  return errors;
}

export function validate(type: QrType, data: FormData): ValidationErrors {
  switch (type) {
    case 'url':
      return validateUrl(data as UrlData);
    case 'wifi':
      return validateWifi(data as WifiData);
    case 'vcard':
      return validateVCard(data as VCardData);
    case 'email':
      return validateEmail(data as EmailData);
    case 'sms':
      return validateSms(data as SmsData);
    case 'text':
      return validatePlainText(data as PlainTextData);
  }
}

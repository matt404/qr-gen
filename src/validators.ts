import type {
  QrType,
  FormData,
  UrlData,
  WifiData,
  VCardData,
  EmailData,
  SmsData,
  PlainTextData,
  PhoneData,
  GeoData,
  EventData,
  ValidationErrors,
} from './types';

const URL_PATTERN = /^(https?:\/\/|ftp:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?(\/\S*)?$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LAT_PATTERN = /^-?([0-8]?\d(\.\d+)?|90(\.0+)?)$/;
const LNG_PATTERN = /^-?(1[0-7]\d(\.\d+)?|180(\.0+)?|[0-9]{1,2}(\.\d+)?)$/;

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

export function validatePhone(data: PhoneData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.phone || !data.phone.trim()) {
    errors.phone = 'Phone number is required';
  }
  return errors;
}

export function validateGeo(data: GeoData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.latitude || !LAT_PATTERN.test(data.latitude)) {
    errors.latitude = 'Please enter a valid latitude (-90 to 90)';
  }
  if (!data.longitude || !LNG_PATTERN.test(data.longitude)) {
    errors.longitude = 'Please enter a valid longitude (-180 to 180)';
  }
  return errors;
}

export function validateEvent(data: EventData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.title || !data.title.trim()) {
    errors.title = 'Event title is required';
  }
  if (!data.startDate) {
    errors.startDate = 'Start date is required';
  }
  if (!data.startTime) {
    errors.startTime = 'Start time is required';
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
    case 'phone':
      return validatePhone(data as PhoneData);
    case 'geo':
      return validateGeo(data as GeoData);
    case 'event':
      return validateEvent(data as EventData);
  }
}

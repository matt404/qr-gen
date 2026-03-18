import { describe, it, expect } from 'vitest';
import {
  validateUrl,
  validateWifi,
  validateVCard,
  validateEmail,
  validateSms,
  validatePlainText,
  validate,
} from './validators';

describe('validateUrl', () => {
  it('returns no errors for a valid URL with https', () => {
    expect(validateUrl({ url: 'https://example.com' })).toEqual({});
  });

  it('returns no errors for a valid URL without protocol', () => {
    expect(validateUrl({ url: 'example.com' })).toEqual({});
  });

  it('returns no errors for URL with path and query', () => {
    expect(validateUrl({ url: 'https://example.com/path?q=1' })).toEqual({});
  });

  it('returns no errors for URL with http protocol', () => {
    expect(validateUrl({ url: 'http://example.com' })).toEqual({});
  });

  it('returns no errors for URL with ftp protocol', () => {
    expect(validateUrl({ url: 'ftp://files.example.com' })).toEqual({});
  });

  it('returns error for empty string', () => {
    expect(validateUrl({ url: '' })).toEqual({ url: 'Please enter a valid URL' });
  });

  it('returns error for invalid URL', () => {
    expect(validateUrl({ url: 'not a url' })).toEqual({ url: 'Please enter a valid URL' });
  });

  it('returns error for just a protocol', () => {
    expect(validateUrl({ url: 'https://' })).toEqual({ url: 'Please enter a valid URL' });
  });
});

describe('validateWifi', () => {
  it('returns no errors when SSID is provided', () => {
    expect(validateWifi({ ssid: 'MyNetwork', password: 'pass', encryption: 'WPA', hidden: false })).toEqual({});
  });

  it('returns error when SSID is empty', () => {
    expect(validateWifi({ ssid: '', password: 'pass', encryption: 'WPA', hidden: false })).toEqual({
      ssid: 'Network name is required',
    });
  });

  it('returns error when SSID is whitespace only', () => {
    expect(validateWifi({ ssid: '   ', password: '', encryption: 'nopass', hidden: false })).toEqual({
      ssid: 'Network name is required',
    });
  });

  it('does not require password when encryption is nopass', () => {
    expect(validateWifi({ ssid: 'OpenNet', password: '', encryption: 'nopass', hidden: false })).toEqual({});
  });

  it('does not require password for WPA either (only SSID required)', () => {
    expect(validateWifi({ ssid: 'Net', password: '', encryption: 'WPA', hidden: false })).toEqual({});
  });
});

describe('validateVCard', () => {
  it('returns no errors when firstName is provided', () => {
    expect(validateVCard({
      firstName: 'John', lastName: '', phone: '', email: '', organization: '', title: '', url: '',
    })).toEqual({});
  });

  it('returns no errors when lastName is provided', () => {
    expect(validateVCard({
      firstName: '', lastName: 'Doe', phone: '', email: '', organization: '', title: '', url: '',
    })).toEqual({});
  });

  it('returns no errors when both names are provided', () => {
    expect(validateVCard({
      firstName: 'John', lastName: 'Doe', phone: '', email: '', organization: '', title: '', url: '',
    })).toEqual({});
  });

  it('returns error when both names are empty', () => {
    expect(validateVCard({
      firstName: '', lastName: '', phone: '123', email: 'a@b.com', organization: 'Org', title: 'Dev', url: '',
    })).toEqual({ name: 'First name or last name is required' });
  });

  it('returns error when both names are whitespace only', () => {
    expect(validateVCard({
      firstName: '  ', lastName: '  ', phone: '', email: '', organization: '', title: '', url: '',
    })).toEqual({ name: 'First name or last name is required' });
  });
});

describe('validateEmail', () => {
  it('returns no errors for valid email', () => {
    expect(validateEmail({ to: 'user@example.com', subject: '', body: '' })).toEqual({});
  });

  it('returns no errors for email with subdomain', () => {
    expect(validateEmail({ to: 'user@mail.example.com', subject: '', body: '' })).toEqual({});
  });

  it('returns error for empty email', () => {
    expect(validateEmail({ to: '', subject: 'Hi', body: 'Hello' })).toEqual({
      to: 'Please enter a valid email address',
    });
  });

  it('returns error for email without @', () => {
    expect(validateEmail({ to: 'userexample.com', subject: '', body: '' })).toEqual({
      to: 'Please enter a valid email address',
    });
  });

  it('returns error for email without domain', () => {
    expect(validateEmail({ to: 'user@', subject: '', body: '' })).toEqual({
      to: 'Please enter a valid email address',
    });
  });

  it('returns error for email without TLD', () => {
    expect(validateEmail({ to: 'user@example', subject: '', body: '' })).toEqual({
      to: 'Please enter a valid email address',
    });
  });
});

describe('validateSms', () => {
  it('returns no errors when phone is provided', () => {
    expect(validateSms({ phone: '+1234567890', message: '' })).toEqual({});
  });

  it('returns error when phone is empty', () => {
    expect(validateSms({ phone: '', message: 'hello' })).toEqual({
      phone: 'Phone number is required',
    });
  });

  it('returns error when phone is whitespace only', () => {
    expect(validateSms({ phone: '   ', message: '' })).toEqual({
      phone: 'Phone number is required',
    });
  });
});

describe('validatePlainText', () => {
  it('returns no errors for non-empty text', () => {
    expect(validatePlainText({ text: 'Hello World' })).toEqual({});
  });

  it('returns error for empty text', () => {
    expect(validatePlainText({ text: '' })).toEqual({
      text: 'Please enter some text',
    });
  });

  it('returns error for whitespace-only text', () => {
    expect(validatePlainText({ text: '   ' })).toEqual({
      text: 'Please enter some text',
    });
  });
});

describe('validate (dispatcher)', () => {
  it('dispatches url type', () => {
    expect(validate('url', { url: 'example.com' })).toEqual({});
  });

  it('dispatches wifi type', () => {
    expect(validate('wifi', { ssid: 'Net', password: '', encryption: 'WPA' } as any)).toEqual({});
  });

  it('dispatches vcard type with valid name', () => {
    expect(validate('vcard', {
      firstName: 'A', lastName: '', phone: '', email: '', organization: '', title: '',
    } as any)).toEqual({});
  });

  it('dispatches email type', () => {
    expect(validate('email', { to: 'a@b.com', subject: '', body: '' } as any)).toEqual({});
  });

  it('dispatches sms type', () => {
    expect(validate('sms', { phone: '123', message: '' } as any)).toEqual({});
  });

  it('dispatches text type', () => {
    expect(validate('text', { text: 'hi' } as any)).toEqual({});
  });

  it('returns errors for invalid url', () => {
    expect(validate('url', { url: '' })).toEqual({ url: 'Please enter a valid URL' });
  });

  it('returns errors for invalid vcard', () => {
    expect(validate('vcard', {
      firstName: '', lastName: '', phone: '', email: '', organization: '', title: '',
    } as any)).toEqual({ name: 'First name or last name is required' });
  });
});

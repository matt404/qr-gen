import { describe, it, expect } from 'vitest';
import {
  encodeUrl,
  encodeWifi,
  encodeVCard,
  encodeEmail,
  encodeSms,
  encodePlainText,
  encode,
} from './encoders';

describe('encodeUrl', () => {
  it('returns URL with existing https protocol as-is', () => {
    expect(encodeUrl({ url: 'https://example.com' })).toBe('https://example.com');
  });

  it('returns URL with http protocol as-is', () => {
    expect(encodeUrl({ url: 'http://example.com' })).toBe('http://example.com');
  });

  it('returns URL with ftp protocol as-is', () => {
    expect(encodeUrl({ url: 'ftp://files.example.com' })).toBe('ftp://files.example.com');
  });

  it('prepends https:// when no protocol present', () => {
    expect(encodeUrl({ url: 'example.com' })).toBe('https://example.com');
  });

  it('prepends https:// for bare domain with path', () => {
    expect(encodeUrl({ url: 'example.com/path?q=1' })).toBe('https://example.com/path?q=1');
  });
});

describe('encodeWifi', () => {
  it('produces correct WiFi string for WPA', () => {
    expect(encodeWifi({ ssid: 'MyNet', password: 'pass123', encryption: 'WPA', hidden: false }))
      .toBe('WIFI:T:WPA;S:MyNet;P:pass123;;');
  });

  it('produces correct WiFi string for WEP', () => {
    expect(encodeWifi({ ssid: 'Net', password: 'key', encryption: 'WEP', hidden: false }))
      .toBe('WIFI:T:WEP;S:Net;P:key;;');
  });

  it('produces correct WiFi string for nopass', () => {
    expect(encodeWifi({ ssid: 'OpenNet', password: '', encryption: 'nopass', hidden: false }))
      .toBe('WIFI:T:nopass;S:OpenNet;P:;;');
  });

  it('escapes special characters in SSID and password', () => {
    expect(encodeWifi({ ssid: 'My;Net', password: 'p:ass', encryption: 'WPA', hidden: false }))
      .toBe('WIFI:T:WPA;S:My\\;Net;P:p\\:ass;;');
  });

  it('escapes backslash, comma, colon, semicolon, and quotes', () => {
    expect(encodeWifi({ ssid: 'a\\b', password: 'c,d"e', encryption: 'WPA', hidden: false }))
      .toBe('WIFI:T:WPA;S:a\\\\b;P:c\\,d\\"e;;');
  });

  it('includes H:true when hidden is true', () => {
    expect(encodeWifi({ ssid: 'Secret', password: 'pw', encryption: 'WPA', hidden: true }))
      .toBe('WIFI:T:WPA;S:Secret;P:pw;H:true;;');
  });
});

describe('encodeVCard', () => {
  it('produces full vCard with all fields', () => {
    const result = encodeVCard({
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1234567890',
      email: 'john@example.com',
      organization: 'Acme',
      title: 'Engineer',
      url: 'https://example.com',
    });
    expect(result).toBe(
      'BEGIN:VCARD\nVERSION:3.0\nN:Doe;John;;;\nFN:John Doe\nTEL:+1234567890\nEMAIL:john@example.com\nORG:Acme\nTITLE:Engineer\nURL:https://example.com\nEND:VCARD'
    );
  });

  it('omits empty optional fields', () => {
    const result = encodeVCard({
      firstName: 'Jane',
      lastName: '',
      phone: '',
      email: '',
      organization: '',
      title: '',
      url: '',
    });
    expect(result).toBe('BEGIN:VCARD\nVERSION:3.0\nN:;Jane;;;\nFN:Jane\nEND:VCARD');
  });

  it('handles only lastName', () => {
    const result = encodeVCard({
      firstName: '',
      lastName: 'Smith',
      phone: '555-1234',
      email: '',
      organization: '',
      title: '',
      url: '',
    });
    expect(result).toContain('N:Smith;;;;');
    expect(result).toContain('FN:Smith');
    expect(result).toContain('TEL:555-1234');
  });
});

describe('encodeEmail', () => {
  it('produces mailto with all fields', () => {
    const result = encodeEmail({ to: 'a@b.com', subject: 'Hi', body: 'Hello there' });
    expect(result).toBe('mailto:a@b.com?subject=Hi&body=Hello%20there');
  });

  it('produces mailto with only recipient', () => {
    expect(encodeEmail({ to: 'a@b.com', subject: '', body: '' })).toBe('mailto:a@b.com');
  });

  it('produces mailto with subject only', () => {
    expect(encodeEmail({ to: 'a@b.com', subject: 'Test', body: '' })).toBe('mailto:a@b.com?subject=Test');
  });

  it('produces mailto with body only', () => {
    expect(encodeEmail({ to: 'a@b.com', subject: '', body: 'msg' })).toBe('mailto:a@b.com?body=msg');
  });

  it('URI-encodes special characters in subject and body', () => {
    const result = encodeEmail({ to: 'x@y.com', subject: 'a&b=c', body: 'line1\nline2' });
    expect(result).toContain('subject=a%26b%3Dc');
    expect(result).toContain('body=line1%0Aline2');
  });
});

describe('encodeSms', () => {
  it('produces smsto with message', () => {
    expect(encodeSms({ phone: '+1234', message: 'hello' })).toBe('smsto:+1234:hello');
  });

  it('produces smsto without message when empty', () => {
    expect(encodeSms({ phone: '+1234', message: '' })).toBe('smsto:+1234');
  });
});

describe('encodePlainText', () => {
  it('returns text as-is', () => {
    expect(encodePlainText({ text: 'Hello World!' })).toBe('Hello World!');
  });

  it('preserves special characters', () => {
    expect(encodePlainText({ text: '<script>alert("xss")</script>' }))
      .toBe('<script>alert("xss")</script>');
  });
});

describe('encode (dispatcher)', () => {
  it('dispatches url type', () => {
    expect(encode('url', { url: 'example.com' })).toBe('https://example.com');
  });

  it('dispatches wifi type', () => {
    expect(encode('wifi', { ssid: 'Net', password: 'pw', encryption: 'WPA' } as any))
      .toBe('WIFI:T:WPA;S:Net;P:pw;;');
  });

  it('dispatches vcard type', () => {
    const result = encode('vcard', {
      firstName: 'A', lastName: 'B', phone: '', email: '', organization: '', title: '',
    } as any);
    expect(result).toContain('BEGIN:VCARD');
  });

  it('dispatches email type', () => {
    expect(encode('email', { to: 'a@b.com', subject: '', body: '' } as any))
      .toBe('mailto:a@b.com');
  });

  it('dispatches sms type', () => {
    expect(encode('sms', { phone: '123', message: '' } as any)).toBe('smsto:123');
  });

  it('dispatches text type', () => {
    expect(encode('text', { text: 'hi' } as any)).toBe('hi');
  });
});

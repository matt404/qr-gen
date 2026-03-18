import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import InputForm from './InputForm';
import type { QrType, FormData, ValidationErrors } from '../types';

const defaultDataByType: Record<QrType, FormData> = {
  url: { url: '' },
  wifi: { ssid: '', password: '', encryption: 'WPA' as const, hidden: false },
  vcard: { firstName: '', lastName: '', phone: '', email: '', organization: '', title: '', url: '' },
  email: { to: '', subject: '', body: '' },
  sms: { phone: '', message: '' },
  text: { text: '' },
  phone: { phone: '' },
  geo: { latitude: '', longitude: '' },
  event: { title: '', location: '', startDate: '', startTime: '', endDate: '', endTime: '' },
};

function renderInputForm(type: QrType, data?: FormData, errors?: ValidationErrors) {
  return render(
    <InputForm
      selectedType={type}
      data={data ?? defaultDataByType[type]}
      errors={errors ?? {}}
      onChange={() => {}}
    />
  );
}

describe('InputForm', () => {
  it('renders UrlForm when selectedType is url', () => {
    renderInputForm('url');
    expect(screen.getByPlaceholderText('https://example.com')).toBeInTheDocument();
  });

  it('renders WifiForm when selectedType is wifi', () => {
    renderInputForm('wifi');
    expect(screen.getByPlaceholderText('My WiFi Network')).toBeInTheDocument();
    expect(screen.getByText('Encryption')).toBeInTheDocument();
  });

  it('renders VCardForm when selectedType is vcard', () => {
    renderInputForm('vcard');
    expect(screen.getByPlaceholderText('John')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Doe')).toBeInTheDocument();
  });

  it('renders EmailForm when selectedType is email', () => {
    renderInputForm('email');
    expect(screen.getByPlaceholderText('recipient@example.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email subject')).toBeInTheDocument();
  });

  it('renders SmsForm when selectedType is sms', () => {
    renderInputForm('sms');
    expect(screen.getByPlaceholderText('+1 555 123 4567')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your message')).toBeInTheDocument();
  });

  it('renders PlainTextForm when selectedType is text', () => {
    renderInputForm('text');
    expect(screen.getByPlaceholderText('Enter your text here')).toBeInTheDocument();
  });

  it('passes errors to the sub-form', () => {
    renderInputForm('url', { url: '' }, { url: 'Please enter a valid URL' });
    expect(screen.getByText('Please enter a valid URL')).toBeInTheDocument();
  });

  it('passes data to the sub-form', () => {
    renderInputForm('url', { url: 'https://test.com' });
    expect(screen.getByDisplayValue('https://test.com')).toBeInTheDocument();
  });
});

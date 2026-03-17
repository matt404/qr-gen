import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DownloadButton, { getDownloadFilename } from './DownloadButton';
import type { QrType } from '../types';
import { createRef } from 'react';

vi.mock('html-to-image', () => ({
  toPng: vi.fn().mockResolvedValue('data:image/png;base64,abc123'),
}));

describe('getDownloadFilename', () => {
  it.each<[QrType, string]>([
    ['url', 'url-qrcode.png'],
    ['wifi', 'wifi-qrcode.png'],
    ['vcard', 'vcard-qrcode.png'],
    ['email', 'email-qrcode.png'],
    ['sms', 'sms-qrcode.png'],
    ['text', 'text-qrcode.png'],
  ])('returns "%s-qrcode.png" for type "%s"', (type, expected) => {
    expect(getDownloadFilename(type)).toBe(expected);
  });
});

describe('DownloadButton', () => {
  it('renders a button with "Download QR Code" text', () => {
    const ref = createRef<HTMLDivElement>();
    render(<DownloadButton qrRef={ref} qrType="url" disabled={false} />);
    expect(screen.getByRole('button', { name: /download qr code/i })).toBeInTheDocument();
  });

  it('is disabled when disabled prop is true', () => {
    const ref = createRef<HTMLDivElement>();
    render(<DownloadButton qrRef={ref} qrType="url" disabled={true} />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('is enabled when disabled prop is false', () => {
    const ref = createRef<HTMLDivElement>();
    render(<DownloadButton qrRef={ref} qrType="url" disabled={false} />);
    expect(screen.getByRole('button')).toBeEnabled();
  });

  it('calls toPng and triggers download on click', async () => {
    const { toPng } = await import('html-to-image');
    const div = document.createElement('div');
    const ref = { current: div };

    render(<DownloadButton qrRef={ref} qrType="wifi" disabled={false} />);
    fireEvent.click(screen.getByRole('button'));

    await vi.waitFor(() => {
      expect(toPng).toHaveBeenCalledWith(div);
    });
  });
});

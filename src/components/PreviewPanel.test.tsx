import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PreviewPanel from './PreviewPanel';

vi.mock('qrcode.react', () => ({
  QRCodeSVG: ({ value, size }: { value: string; size: number }) => (
    <svg data-testid="qr-svg" data-value={value} data-size={size} />
  ),
}));

describe('PreviewPanel', () => {
  it('shows placeholder when qrValue is empty', () => {
    render(<PreviewPanel qrValue="" />);
    expect(screen.getByText('Enter data to generate QR code')).toBeInTheDocument();
  });

  it('does not render QR code when qrValue is empty', () => {
    render(<PreviewPanel qrValue="" />);
    expect(screen.queryByTestId('qr-svg')).not.toBeInTheDocument();
  });

  it('renders QR code when qrValue is non-empty', () => {
    render(<PreviewPanel qrValue="https://example.com" />);
    const svg = screen.getByTestId('qr-svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('data-value', 'https://example.com');
    expect(svg).toHaveAttribute('data-size', '256');
  });

  it('does not show placeholder when qrValue is non-empty', () => {
    render(<PreviewPanel qrValue="test" />);
    expect(screen.queryByText('Enter data to generate QR code')).not.toBeInTheDocument();
  });

  it('attaches qrRef to the QR code container', () => {
    const ref = { current: null } as React.RefObject<HTMLDivElement | null>;
    render(<PreviewPanel qrValue="test" qrRef={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

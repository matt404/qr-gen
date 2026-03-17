import { useCallback } from 'react';
import { Button } from 'react-bootstrap';
import { FiDownload } from 'react-icons/fi';
import { toPng } from 'html-to-image';
import type { RefObject } from 'react';
import type { QrType } from '../types';

interface DownloadButtonProps {
  qrRef: RefObject<HTMLDivElement | null>;
  qrType: QrType;
  disabled: boolean;
}

export function getDownloadFilename(type: QrType): string {
  return `${type}-qrcode.png`;
}

export default function DownloadButton({ qrRef, qrType, disabled }: DownloadButtonProps) {
  const handleDownload = useCallback(async () => {
    if (!qrRef.current) return;

    try {
      const dataUrl = await toPng(qrRef.current);
      const link = document.createElement('a');
      link.download = getDownloadFilename(qrType);
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export QR code:', err);
    }
  }, [qrRef, qrType]);

  return (
    <Button
      variant="primary"
      disabled={disabled}
      onClick={handleDownload}
      className="w-100 mt-3 d-flex align-items-center justify-content-center gap-2"
    >
      <FiDownload /> Download QR Code
    </Button>
  );
}

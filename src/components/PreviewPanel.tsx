import { Card } from 'react-bootstrap';
import { QRCodeSVG } from 'qrcode.react';
import type { RefObject } from 'react';

interface PreviewPanelProps {
  qrValue: string;
  qrRef?: RefObject<HTMLDivElement | null>;
}

export default function PreviewPanel({ qrValue, qrRef }: PreviewPanelProps) {
  return (
    <Card className="text-center">
      <Card.Body>
        {qrValue ? (
          <div
            ref={qrRef}
            className="d-inline-block p-3"
            style={{ backgroundColor: '#ffffff', borderRadius: '8px' }}
          >
            <QRCodeSVG value={qrValue} size={256} />
          </div>
        ) : (
          <p className="text-muted my-5">Enter data to generate QR code</p>
        )}
      </Card.Body>
    </Card>
  );
}

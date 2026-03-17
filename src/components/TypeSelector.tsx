import { ButtonGroup, Button } from 'react-bootstrap';
import type { QrType } from '../types';

interface TypeSelectorProps {
  selectedType: QrType;
  onTypeChange: (type: QrType) => void;
}

const QR_TYPE_LABELS: { type: QrType; label: string }[] = [
  { type: 'url', label: 'URL' },
  { type: 'wifi', label: 'WiFi' },
  { type: 'vcard', label: 'vCard' },
  { type: 'email', label: 'Email' },
  { type: 'sms', label: 'SMS' },
  { type: 'text', label: 'Plain Text' },
];

export default function TypeSelector({ selectedType, onTypeChange }: TypeSelectorProps) {
  return (
    <ButtonGroup className="d-flex flex-wrap mb-3" aria-label="QR code type selector">
      {QR_TYPE_LABELS.map(({ type, label }) => (
        <Button
          key={type}
          variant={selectedType === type ? 'light' : 'outline-light'}
          active={selectedType === type}
          onClick={() => onTypeChange(type)}
          aria-pressed={selectedType === type}
        >
          {label}
        </Button>
      ))}
    </ButtonGroup>
  );
}

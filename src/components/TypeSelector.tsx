import { ButtonGroup, Button } from 'react-bootstrap';
import { FiLink, FiWifi, FiUser, FiMail, FiMessageSquare, FiFileText, FiPhone, FiMapPin, FiCalendar } from 'react-icons/fi';
import type { QrType } from '../types';
import type { IconType } from 'react-icons';

interface TypeSelectorProps {
  selectedType: QrType;
  onTypeChange: (type: QrType) => void;
}

const QR_TYPE_LABELS: { type: QrType; label: string; icon: IconType }[] = [
  { type: 'url', label: 'URL', icon: FiLink },
  { type: 'wifi', label: 'WiFi', icon: FiWifi },
  { type: 'vcard', label: 'vCard', icon: FiUser },
  { type: 'email', label: 'Email', icon: FiMail },
  { type: 'sms', label: 'SMS', icon: FiMessageSquare },
  { type: 'phone', label: 'Phone', icon: FiPhone },
  { type: 'geo', label: 'Location', icon: FiMapPin },
  { type: 'event', label: 'Event', icon: FiCalendar },
  { type: 'text', label: 'Text', icon: FiFileText },
];

export default function TypeSelector({ selectedType, onTypeChange }: TypeSelectorProps) {
  return (
    <ButtonGroup className="d-flex flex-wrap mb-3" aria-label="QR code type selector">
      {QR_TYPE_LABELS.map(({ type, label, icon: Icon }) => (
        <Button
          key={type}
          variant={selectedType === type ? 'light' : 'outline-light'}
          active={selectedType === type}
          onClick={() => onTypeChange(type)}
          aria-pressed={selectedType === type}
          className="d-flex align-items-center justify-content-center gap-2"
        >
          <Icon /> {label}
        </Button>
      ))}
    </ButtonGroup>
  );
}

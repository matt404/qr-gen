import { useState, useRef, useCallback } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FiGrid } from 'react-icons/fi';
import type { QrType, FormData, ValidationErrors } from './types';
import { validate } from './validators';
import { encode } from './encoders';
import TypeSelector from './components/TypeSelector';
import InputForm from './components/InputForm';
import PreviewPanel from './components/PreviewPanel';
import DownloadButton from './components/DownloadButton';

const DEFAULT_FORM_DATA: Record<QrType, FormData> = {
  url: { url: '' },
  wifi: { ssid: '', password: '', encryption: 'WPA', hidden: false },
  vcard: { firstName: '', lastName: '', phone: '', email: '', organization: '', title: '', url: '' },
  email: { to: '', subject: '', body: '' },
  sms: { phone: '', message: '' },
  text: { text: '' },
  phone: { phone: '' },
  geo: { latitude: '', longitude: '' },
  event: { title: '', location: '', startDate: '', startTime: '', endDate: '', endTime: '' },
};

function App() {
  const [selectedType, setSelectedType] = useState<QrType>('url');
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM_DATA.url);
  const [qrValue, setQrValue] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const qrRef = useRef<HTMLDivElement>(null);

  const handleTypeChange = useCallback((type: QrType) => {
    setSelectedType(type);
    setFormData({ ...DEFAULT_FORM_DATA[type] });
    setQrValue('');
    setErrors({});
  }, []);

  const handleFormDataChange = useCallback((data: FormData) => {
    setFormData(data);
    const validationErrors = validate(selectedType, data);
    if (Object.keys(validationErrors).length === 0) {
      setQrValue(encode(selectedType, data));
      setErrors({});
    } else {
      setQrValue('');
      setErrors(validationErrors);
    }
  }, [selectedType]);

  return (
    <Container className="py-4">
      <h1 className="text-center mb-4 d-flex align-items-center justify-content-center gap-2">
        <FiGrid /> QR Code Generator
      </h1>
      <TypeSelector selectedType={selectedType} onTypeChange={handleTypeChange} />
      <Row className="mt-3">
        <Col md={6} className="mb-3">
          <InputForm
            selectedType={selectedType}
            data={formData}
            errors={errors}
            onChange={handleFormDataChange}
          />
        </Col>
        <Col md={6}>
          <PreviewPanel qrValue={qrValue} qrRef={qrRef} />
          <DownloadButton qrRef={qrRef} qrType={selectedType} disabled={!qrValue} />
        </Col>
      </Row>
    </Container>
  );
}

export default App;

import { Form } from 'react-bootstrap';
import type { SmsData, ValidationErrors } from '../../types';

interface SmsFormProps {
  data: SmsData;
  errors: ValidationErrors;
  onChange: (data: SmsData) => void;
}

export default function SmsForm({ data, errors, onChange }: SmsFormProps) {
  return (
    <>
      <Form.Group className="mb-3" controlId="phone">
        <Form.Label>Phone Number</Form.Label>
        <Form.Control
          type="tel"
          placeholder="+1 555 123 4567"
          value={data.phone}
          isInvalid={!!errors.phone}
          onChange={(e) => onChange({ ...data, phone: e.target.value })}
        />
        <Form.Control.Feedback type="invalid">
          {errors.phone}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="message">
        <Form.Label>Message</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Your message"
          value={data.message}
          isInvalid={!!errors.message}
          onChange={(e) => onChange({ ...data, message: e.target.value })}
        />
        <Form.Control.Feedback type="invalid">
          {errors.message}
        </Form.Control.Feedback>
      </Form.Group>
    </>
  );
}

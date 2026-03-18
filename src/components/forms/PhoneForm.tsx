import { Form } from 'react-bootstrap';
import type { PhoneData, ValidationErrors } from '../../types';

interface PhoneFormProps {
  data: PhoneData;
  errors: ValidationErrors;
  onChange: (data: PhoneData) => void;
}

export default function PhoneForm({ data, errors, onChange }: PhoneFormProps) {
  return (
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
  );
}

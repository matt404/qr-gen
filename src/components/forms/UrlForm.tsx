import { Form } from 'react-bootstrap';
import type { UrlData, ValidationErrors } from '../../types';

interface UrlFormProps {
  data: UrlData;
  errors: ValidationErrors;
  onChange: (data: UrlData) => void;
}

export default function UrlForm({ data, errors, onChange }: UrlFormProps) {
  return (
    <Form.Group className="mb-3" controlId="url">
      <Form.Label>URL</Form.Label>
      <Form.Control
        type="url"
        placeholder="https://example.com"
        value={data.url}
        isInvalid={!!errors.url}
        onChange={(e) => onChange({ ...data, url: e.target.value })}
      />
      <Form.Control.Feedback type="invalid">
        {errors.url}
      </Form.Control.Feedback>
    </Form.Group>
  );
}

import { Form } from 'react-bootstrap';
import type { PlainTextData, ValidationErrors } from '../../types';

interface PlainTextFormProps {
  data: PlainTextData;
  errors: ValidationErrors;
  onChange: (data: PlainTextData) => void;
}

export default function PlainTextForm({ data, errors, onChange }: PlainTextFormProps) {
  return (
    <Form.Group className="mb-3" controlId="text">
      <Form.Label>Text</Form.Label>
      <Form.Control
        as="textarea"
        rows={5}
        placeholder="Enter your text here"
        value={data.text}
        isInvalid={!!errors.text}
        onChange={(e) => onChange({ ...data, text: e.target.value })}
      />
      <Form.Control.Feedback type="invalid">
        {errors.text}
      </Form.Control.Feedback>
    </Form.Group>
  );
}

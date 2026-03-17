import { Form } from 'react-bootstrap';
import type { EmailData, ValidationErrors } from '../../types';

interface EmailFormProps {
  data: EmailData;
  errors: ValidationErrors;
  onChange: (data: EmailData) => void;
}

export default function EmailForm({ data, errors, onChange }: EmailFormProps) {
  return (
    <>
      <Form.Group className="mb-3" controlId="to">
        <Form.Label>To</Form.Label>
        <Form.Control
          type="email"
          placeholder="recipient@example.com"
          value={data.to}
          isInvalid={!!errors.to}
          onChange={(e) => onChange({ ...data, to: e.target.value })}
        />
        <Form.Control.Feedback type="invalid">
          {errors.to}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="subject">
        <Form.Label>Subject</Form.Label>
        <Form.Control
          type="text"
          placeholder="Email subject"
          value={data.subject}
          isInvalid={!!errors.subject}
          onChange={(e) => onChange({ ...data, subject: e.target.value })}
        />
        <Form.Control.Feedback type="invalid">
          {errors.subject}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="body">
        <Form.Label>Body</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Email body"
          value={data.body}
          isInvalid={!!errors.body}
          onChange={(e) => onChange({ ...data, body: e.target.value })}
        />
        <Form.Control.Feedback type="invalid">
          {errors.body}
        </Form.Control.Feedback>
      </Form.Group>
    </>
  );
}

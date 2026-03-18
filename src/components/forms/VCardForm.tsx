import { Form, Row, Col } from 'react-bootstrap';
import type { VCardData, ValidationErrors } from '../../types';

interface VCardFormProps {
  data: VCardData;
  errors: ValidationErrors;
  onChange: (data: VCardData) => void;
}

export default function VCardForm({ data, errors, onChange }: VCardFormProps) {
  const handleChange = (field: keyof VCardData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...data, [field]: e.target.value });
  };

  return (
    <>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3" controlId="firstName">
            <Form.Label>First Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="John"
              value={data.firstName}
              isInvalid={!!errors.firstName}
              onChange={handleChange('firstName')}
            />
            <Form.Control.Feedback type="invalid">
              {errors.firstName}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3" controlId="lastName">
    
        <Form.Label>Last Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Doe"
              value={data.lastName}
              isInvalid={!!errors.lastName}
              onChange={handleChange('lastName')}
            />
            <Form.Control.Feedback type="invalid">
              {errors.lastName}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3" controlId="phone">
        <Form.Label>Phone</Form.Label>
        <Form.Control
          type="tel"
          placeholder="+1 555 123 4567"
          value={data.phone}
          isInvalid={!!errors.phone}
          onChange={handleChange('phone')}
        />
        <Form.Control.Feedback type="invalid">
          {errors.phone}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="email">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          placeholder="john@example.com"
          value={data.email}
          isInvalid={!!errors.email}
          onChange={handleChange('email')}
        />
        <Form.Control.Feedback type="invalid">
          {errors.email}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="organization">
        <Form.Label>Organization</Form.Label>
        <Form.Control
          type="text"
          placeholder="Acme Inc."
          value={data.organization}
          isInvalid={!!errors.organization}
          onChange={handleChange('organization')}
        />
        <Form.Control.Feedback type="invalid">
          {errors.organization}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="title">
        <Form.Label>Job Title</Form.Label>
        <Form.Control
          type="text"
          placeholder="Software Engineer"
          value={data.title}
          isInvalid={!!errors.title}
          onChange={handleChange('title')}
        />
        <Form.Control.Feedback type="invalid">
          {errors.title}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="url">
        <Form.Label>Website</Form.Label>
        <Form.Control
          type="url"
          placeholder="https://example.com"
          value={data.url}
          isInvalid={!!errors.url}
          onChange={handleChange('url')}
        />
        <Form.Control.Feedback type="invalid">
          {errors.url}
        </Form.Control.Feedback>
      </Form.Group>
    </>
  );
}

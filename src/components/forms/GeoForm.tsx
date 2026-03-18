import { Form, Row, Col } from 'react-bootstrap';
import type { GeoData, ValidationErrors } from '../../types';

interface GeoFormProps {
  data: GeoData;
  errors: ValidationErrors;
  onChange: (data: GeoData) => void;
}

export default function GeoForm({ data, errors, onChange }: GeoFormProps) {
  return (
    <Row>
      <Col md={6}>
        <Form.Group className="mb-3" controlId="latitude">
          <Form.Label>Latitude</Form.Label>
          <Form.Control
            type="text"
            placeholder="37.7749"
            value={data.latitude}
            isInvalid={!!errors.latitude}
            onChange={(e) => onChange({ ...data, latitude: e.target.value })}
          />
          <Form.Control.Feedback type="invalid">
            {errors.latitude}
          </Form.Control.Feedback>
        </Form.Group>
      </Col>
      <Col md={6}>
        <Form.Group className="mb-3" controlId="longitude">
          <Form.Label>Longitude</Form.Label>
          <Form.Control
            type="text"
            placeholder="-122.4194"
            value={data.longitude}
            isInvalid={!!errors.longitude}
            onChange={(e) => onChange({ ...data, longitude: e.target.value })}
          />
          <Form.Control.Feedback type="invalid">
            {errors.longitude}
          </Form.Control.Feedback>
        </Form.Group>
      </Col>
    </Row>
  );
}

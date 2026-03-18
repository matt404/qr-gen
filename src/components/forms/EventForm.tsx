import { Form, Row, Col } from 'react-bootstrap';
import type { EventData, ValidationErrors } from '../../types';

interface EventFormProps {
  data: EventData;
  errors: ValidationErrors;
  onChange: (data: EventData) => void;
}

export default function EventForm({ data, errors, onChange }: EventFormProps) {
  return (
    <>
      <Form.Group className="mb-3" controlId="eventTitle">
        <Form.Label>Event Title</Form.Label>
        <Form.Control
          type="text"
          placeholder="Team Meeting"
          value={data.title}
          isInvalid={!!errors.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
        />
        <Form.Control.Feedback type="invalid">
          {errors.title}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="location">
        <Form.Label>Location</Form.Label>
        <Form.Control
          type="text"
          placeholder="Conference Room A"
          value={data.location}
          onChange={(e) => onChange({ ...data, location: e.target.value })}
        />
      </Form.Group>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3" controlId="startDate">
            <Form.Label>Start Date</Form.Label>
            <Form.Control
              type="date"
              value={data.startDate}
              isInvalid={!!errors.startDate}
              onChange={(e) => onChange({ ...data, startDate: e.target.value })}
            />
            <Form.Control.Feedback type="invalid">
              {errors.startDate}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3" controlId="startTime">
            <Form.Label>Start Time</Form.Label>
            <Form.Control
              type="time"
              value={data.startTime}
              isInvalid={!!errors.startTime}
              onChange={(e) => onChange({ ...data, startTime: e.target.value })}
            />
            <Form.Control.Feedback type="invalid">
              {errors.startTime}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3" controlId="endDate">
            <Form.Label>End Date</Form.Label>
            <Form.Control
              type="date"
              value={data.endDate}
              onChange={(e) => onChange({ ...data, endDate: e.target.value })}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3" controlId="endTime">
            <Form.Label>End Time</Form.Label>
            <Form.Control
              type="time"
              value={data.endTime}
              onChange={(e) => onChange({ ...data, endTime: e.target.value })}
            />
          </Form.Group>
        </Col>
      </Row>
    </>
  );
}

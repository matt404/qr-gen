import { Form } from 'react-bootstrap';
import type { WifiData, ValidationErrors } from '../../types';

interface WifiFormProps {
  data: WifiData;
  errors: ValidationErrors;
  onChange: (data: WifiData) => void;
}

export default function WifiForm({ data, errors, onChange }: WifiFormProps) {
  const isNoPass = data.encryption === 'nopass';

  return (
    <>
      <Form.Group className="mb-3" controlId="ssid">
        <Form.Label>Network Name (SSID)</Form.Label>
        <Form.Control
          type="text"
          placeholder="My WiFi Network"
          value={data.ssid}
          isInvalid={!!errors.ssid}
          onChange={(e) => onChange({ ...data, ssid: e.target.value })}
        />
        <Form.Control.Feedback type="invalid">
          {errors.ssid}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="encryption">
        <Form.Label>Encryption</Form.Label>
        <Form.Select
          value={data.encryption}
          onChange={(e) => {
            const encryption = e.target.value as WifiData['encryption'];
            onChange({
              ...data,
              encryption,
              password: encryption === 'nopass' ? '' : data.password,
            });
          }}
        >
          <option value="WPA">WPA/WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">None</option>
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3" controlId="password">
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="text"
          placeholder="Network password"
          value={data.password}
          disabled={isNoPass}
          isInvalid={!!errors.password}
          onChange={(e) => onChange({ ...data, password: e.target.value })}
        />
        <Form.Control.Feedback type="invalid">
          {errors.password}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Check
        type="switch"
        id="hidden"
        label="Hidden network"
        checked={data.hidden}
        onChange={(e) => onChange({ ...data, hidden: e.target.checked })}
        className="mb-3"
      />
    </>
  );
}

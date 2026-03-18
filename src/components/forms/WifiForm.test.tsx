import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import WifiForm from './WifiForm';
import type { WifiData } from '../../types';

describe('WifiForm', () => {
  const defaultData: WifiData = { ssid: '', password: '', encryption: 'WPA', hidden: false };

  it('renders SSID, password, and encryption fields', () => {
    render(<WifiForm data={defaultData} errors={{}} onChange={() => {}} />);
    expect(screen.getByLabelText('Network Name (SSID)')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Encryption')).toBeInTheDocument();
  });

  it('calls onChange when SSID changes', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<WifiForm data={defaultData} errors={{}} onChange={handleChange} />);
    await user.type(screen.getByLabelText('Network Name (SSID)'), 'A');
    expect(handleChange).toHaveBeenCalledWith({ ...defaultData, ssid: 'A' });
  });

  it('disables password field when encryption is nopass', () => {
    const data: WifiData = { ssid: 'test', password: '', encryption: 'nopass', hidden: false };
    render(<WifiForm data={data} errors={{}} onChange={() => {}} />);
    expect(screen.getByLabelText('Password')).toBeDisabled();
  });

  it('enables password field when encryption is WPA', () => {
    render(<WifiForm data={defaultData} errors={{}} onChange={() => {}} />);
    expect(screen.getByLabelText('Password')).not.toBeDisabled();
  });

  it('clears password when switching to nopass encryption', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    const data: WifiData = { ssid: 'net', password: 'secret', encryption: 'WPA', hidden: false };
    render(<WifiForm data={data} errors={{}} onChange={handleChange} />);
    await user.selectOptions(screen.getByLabelText('Encryption'), 'nopass');
    expect(handleChange).toHaveBeenCalledWith({ ssid: 'net', password: '', encryption: 'nopass', hidden: false });
  });

  it('shows validation error for SSID', () => {
    render(<WifiForm data={defaultData} errors={{ ssid: 'Network name is required' }} onChange={() => {}} />);
    expect(screen.getByText('Network name is required')).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import SmsForm from './SmsForm';
import type { SmsData } from '../../types';

describe('SmsForm', () => {
  const defaultData: SmsData = { phone: '', message: '' };

  it('renders phone and message fields', () => {
    render(<SmsForm data={defaultData} errors={{}} onChange={() => {}} />);
    expect(screen.getByLabelText('Phone Number')).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toBeInTheDocument();
  });

  it('calls onChange when phone changes', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<SmsForm data={defaultData} errors={{}} onChange={handleChange} />);
    await user.type(screen.getByLabelText('Phone Number'), '5');
    expect(handleChange).toHaveBeenCalledWith({ ...defaultData, phone: '5' });
  });

  it('shows validation error for phone', () => {
    render(<SmsForm data={defaultData} errors={{ phone: 'Phone number is required' }} onChange={() => {}} />);
    expect(screen.getByText('Phone number is required')).toBeInTheDocument();
  });

  it('marks phone as invalid when error exists', () => {
    render(<SmsForm data={defaultData} errors={{ phone: 'Required' }} onChange={() => {}} />);
    expect(screen.getByLabelText('Phone Number')).toHaveClass('is-invalid');
  });
});

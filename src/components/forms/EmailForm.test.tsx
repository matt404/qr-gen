import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import EmailForm from './EmailForm';
import type { EmailData } from '../../types';

describe('EmailForm', () => {
  const defaultData: EmailData = { to: '', subject: '', body: '' };

  it('renders to, subject, and body fields', () => {
    render(<EmailForm data={defaultData} errors={{}} onChange={() => {}} />);
    expect(screen.getByLabelText('To')).toBeInTheDocument();
    expect(screen.getByLabelText('Subject')).toBeInTheDocument();
    expect(screen.getByLabelText('Body')).toBeInTheDocument();
  });

  it('calls onChange when to field changes', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<EmailForm data={defaultData} errors={{}} onChange={handleChange} />);
    await user.type(screen.getByLabelText('To'), 'a');
    expect(handleChange).toHaveBeenCalledWith({ ...defaultData, to: 'a' });
  });

  it('shows validation error for to field', () => {
    render(<EmailForm data={defaultData} errors={{ to: 'Please enter a valid email address' }} onChange={() => {}} />);
    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
  });

  it('marks to field as invalid when error exists', () => {
    render(<EmailForm data={defaultData} errors={{ to: 'Invalid' }} onChange={() => {}} />);
    expect(screen.getByLabelText('To')).toHaveClass('is-invalid');
  });
});

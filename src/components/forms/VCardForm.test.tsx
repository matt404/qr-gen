import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import VCardForm from './VCardForm';
import type { VCardData } from '../../types';

describe('VCardForm', () => {
  const defaultData: VCardData = {
    firstName: '', lastName: '', phone: '', email: '', organization: '', title: '', url: '',
  };

  it('renders all vCard fields', () => {
    render(<VCardForm data={defaultData} errors={{}} onChange={() => {}} />);
    expect(screen.getByLabelText('First Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Last Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Phone')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Organization')).toBeInTheDocument();
    expect(screen.getByLabelText('Job Title')).toBeInTheDocument();
  });

  it('calls onChange with updated firstName', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<VCardForm data={defaultData} errors={{}} onChange={handleChange} />);
    await user.type(screen.getByLabelText('First Name'), 'J');
    expect(handleChange).toHaveBeenCalledWith({ ...defaultData, firstName: 'J' });
  });

  it('shows validation error for firstName', () => {
    render(<VCardForm data={defaultData} errors={{ firstName: 'First name or last name is required' }} onChange={() => {}} />);
    expect(screen.getByText('First name or last name is required')).toBeInTheDocument();
  });

  it('displays current data values', () => {
    const data: VCardData = {
      firstName: 'John', lastName: 'Doe', phone: '555', email: 'j@d.com', organization: 'Acme', title: 'Dev', url: '',
    };
    render(<VCardForm data={data} errors={{}} onChange={() => {}} />);
    expect(screen.getByDisplayValue('John')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Doe')).toBeInTheDocument();
  });
});

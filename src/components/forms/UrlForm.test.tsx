import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import UrlForm from './UrlForm';

describe('UrlForm', () => {
  const defaultData = { url: '' };

  it('renders a URL input with placeholder', () => {
    render(<UrlForm data={defaultData} errors={{}} onChange={() => {}} />);
    expect(screen.getByPlaceholderText('https://example.com')).toBeInTheDocument();
  });

  it('displays the current url value', () => {
    render(<UrlForm data={{ url: 'https://test.com' }} errors={{}} onChange={() => {}} />);
    expect(screen.getByDisplayValue('https://test.com')).toBeInTheDocument();
  });

  it('calls onChange when the url input changes', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<UrlForm data={defaultData} errors={{}} onChange={handleChange} />);
    await user.type(screen.getByPlaceholderText('https://example.com'), 'a');
    expect(handleChange).toHaveBeenCalledWith({ url: 'a' });
  });

  it('shows validation error when errors.url is set', () => {
    render(<UrlForm data={defaultData} errors={{ url: 'Please enter a valid URL' }} onChange={() => {}} />);
    expect(screen.getByText('Please enter a valid URL')).toBeInTheDocument();
  });

  it('marks the input as invalid when errors.url is set', () => {
    render(<UrlForm data={defaultData} errors={{ url: 'Invalid' }} onChange={() => {}} />);
    const input = screen.getByPlaceholderText('https://example.com');
    expect(input).toHaveClass('is-invalid');
  });
});

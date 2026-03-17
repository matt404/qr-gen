import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import PlainTextForm from './PlainTextForm';

describe('PlainTextForm', () => {
  const defaultData = { text: '' };

  it('renders a multi-line textarea', () => {
    render(<PlainTextForm data={defaultData} errors={{}} onChange={() => {}} />);
    const textarea = screen.getByLabelText('Text');
    expect(textarea).toBeInTheDocument();
    expect(textarea.tagName).toBe('TEXTAREA');
  });

  it('calls onChange when text changes', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<PlainTextForm data={defaultData} errors={{}} onChange={handleChange} />);
    await user.type(screen.getByLabelText('Text'), 'H');
    expect(handleChange).toHaveBeenCalledWith({ text: 'H' });
  });

  it('shows validation error for text', () => {
    render(<PlainTextForm data={defaultData} errors={{ text: 'Please enter some text' }} onChange={() => {}} />);
    expect(screen.getByText('Please enter some text')).toBeInTheDocument();
  });

  it('marks textarea as invalid when error exists', () => {
    render(<PlainTextForm data={defaultData} errors={{ text: 'Required' }} onChange={() => {}} />);
    expect(screen.getByLabelText('Text')).toHaveClass('is-invalid');
  });
});

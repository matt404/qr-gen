import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import TypeSelector from './TypeSelector';
import type { QrType } from '../types';

describe('TypeSelector', () => {
  const allLabels = ['URL', 'WiFi', 'vCard', 'Email', 'SMS', 'Phone', 'Location', 'Event', 'Text'];

  it('renders all QR type buttons', () => {
    render(<TypeSelector selectedType="url" onTypeChange={() => {}} />);
    for (const label of allLabels) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    }
  });

  it('highlights the selected type', () => {
    render(<TypeSelector selectedType="wifi" onTypeChange={() => {}} />);
    const wifiBtn = screen.getByRole('button', { name: 'WiFi' });
    expect(wifiBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('does not highlight unselected types', () => {
    render(<TypeSelector selectedType="url" onTypeChange={() => {}} />);
    const emailBtn = screen.getByRole('button', { name: 'Email' });
    expect(emailBtn).toHaveAttribute('aria-pressed', 'false');
  });

  it('calls onTypeChange when a type is clicked', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<TypeSelector selectedType="url" onTypeChange={handleChange} />);

    await user.click(screen.getByRole('button', { name: 'vCard' }));
    expect(handleChange).toHaveBeenCalledWith('vcard');
  });

  it('calls onTypeChange with correct type for each button', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<TypeSelector selectedType="url" onTypeChange={handleChange} />);

    const expectedTypes: QrType[] = ['url', 'wifi', 'vcard', 'email', 'sms', 'phone', 'geo', 'event', 'text'];
    for (let i = 0; i < allLabels.length; i++) {
      await user.click(screen.getByRole('button', { name: allLabels[i] }));
      expect(handleChange).toHaveBeenCalledWith(expectedTypes[i]);
    }
  });
});

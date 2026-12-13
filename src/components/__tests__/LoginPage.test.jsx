import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import LoginPage from '../LoginPage';

describe('LoginPage', () => {
  it('shows validation errors when submitting empty login form', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <LoginPage onLoginSuccess={vi.fn()} />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /Sign In to Portal/i }));

    expect(screen.getByText('Email or Roll Number is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
  });

  it('switches to create account mode and validates password confirmation', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <LoginPage onLoginSuccess={vi.fn()} />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /Create Account/i }));

    await user.type(screen.getByPlaceholderText(/e\.g\. abc xyz/i), 'Test Student');
    await user.type(screen.getByPlaceholderText(/e\.g\. 210050012@iitb\.ac\.in/i), 'test@iitb.ac.in');
    await user.type(screen.getByLabelText('Password'), 'pass123');
    await user.type(screen.getByLabelText('Confirm Password'), 'mismatch');
    const createButtons = screen.getAllByRole('button', { name: 'Create Account' });
    await user.click(createButtons[createButtons.length - 1]);

    expect(screen.getByText('Passwords do not match')).toBeInTheDocument();
  });
});

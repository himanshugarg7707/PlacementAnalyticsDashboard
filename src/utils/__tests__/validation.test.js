import { describe, expect, it } from 'vitest';
import { validateAuthForm, validateCorrectionReport } from '../validation';

describe('validateAuthForm', () => {
  it('requires email and password for login', () => {
    const errors = validateAuthForm({ email: '', password: '' }, 'login');
    expect(errors.email).toBe('Email or Roll Number is required');
    expect(errors.password).toBe('Password is required');
  });

  it('validates email format when @ is included', () => {
    const errors = validateAuthForm({ email: 'bad@email', password: 'secret' }, 'login');
    expect(errors.email).toBe('Please enter a valid email format');
  });

  it('validates registration name and password confirmation', () => {
    const errors = validateAuthForm(
      {
        name: 'A',
        email: 'student@iitb.ac.in',
        password: 'password123',
        confirmPassword: 'different',
      },
      'register'
    );
    expect(errors.name).toBe('Full name must be at least 2 characters');
    expect(errors.confirmPassword).toBe('Passwords do not match');
  });

  it('returns empty object for valid registration input', () => {
    const errors = validateAuthForm(
      {
        name: 'Himanshu Garg',
        email: 'himanshu@iitb.ac.in',
        password: 'password123',
        confirmPassword: 'password123',
      },
      'register'
    );
    expect(errors).toEqual({});
  });
});

describe('validateCorrectionReport', () => {
  it('rejects empty record and short notes', () => {
    const errors = validateCorrectionReport({ kind: 'Company record', record: '', notes: 'abc' });
    expect(errors.record).toBe('Please select or enter a record');
    expect(errors.notes).toBe('Correction description must be at least 5 characters');
  });

  it('accepts valid correction report', () => {
    const errors = validateCorrectionReport({
      kind: 'Company record',
      record: 'Google',
      notes: 'Updated CTC range for 2024-25.',
    });
    expect(errors).toEqual({});
  });
});

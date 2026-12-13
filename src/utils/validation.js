export function validateAuthForm(formData, mode = 'login') {
  const errs = {};
  const emailKey = (formData.email || '').trim().toLowerCase();

  if (mode === 'register') {
    if (!formData.name || !formData.name.trim()) {
      errs.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      errs.name = 'Full name must be at least 2 characters';
    }
  }

  if (!emailKey) {
    errs.email = 'Email or Roll Number is required';
  } else if (emailKey.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailKey)) {
    errs.email = 'Please enter a valid email format';
  }

  if (!formData.password) {
    errs.password = 'Password is required';
  } else if (formData.password.length < 4) {
    errs.password = 'Password must be at least 4 characters';
  }

  if (mode === 'register' && formData.password !== formData.confirmPassword) {
    errs.confirmPassword = 'Passwords do not match';
  }

  return errs;
}

export function validateCorrectionReport({ kind, record, notes }) {
  const errs = {};

  if (!kind || !kind.trim()) {
    errs.kind = 'Report type is required';
  }

  if (!record || !record.trim()) {
    errs.record = 'Please select or enter a record';
  } else if (record.trim().length > 120) {
    errs.record = 'Record label must be 120 characters or fewer';
  }

  if (!notes || !notes.trim()) {
    errs.notes = 'Enter a correction description';
  } else if (notes.trim().length < 5) {
    errs.notes = 'Correction description must be at least 5 characters';
  } else if (notes.trim().length > 1000) {
    errs.notes = 'Correction description must be 1000 characters or fewer';
  }

  return errs;
}

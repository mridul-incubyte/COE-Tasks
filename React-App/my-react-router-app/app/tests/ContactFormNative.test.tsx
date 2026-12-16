import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactFormNative } from '../Components/ContactFormNative';
import { type ContactFormData } from '../Components/ContactForm';

afterEach(cleanup);

const validData: ContactFormData = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hello there!',
};

const field = {
  name: () => screen.getByRole('textbox', { name: /name/i }),
  email: () => screen.getByRole('textbox', { name: /email/i }),
  message: () => screen.getByRole('textbox', { name: /message/i }),
};

function renderForm() {
  const onSubmit = vi.fn();
  render(<ContactFormNative onSubmit={onSubmit} />);
  return { onSubmit };
}

function type(name: keyof ContactFormData, value: string) {
  fireEvent.change(field[name](), { target: { value } });
}

function fillForm(values: ContactFormData) {
  (Object.keys(values) as (keyof ContactFormData)[]).forEach((key) => type(key, values[key]));
}

function submit() {
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
}

describe('ContactFormNative — accessibility', () => {
  it('exposes every field as a labelled, required textbox', () => {
    renderForm();

    for (const getField of Object.values(field)) {
      expect(getField()).toBeRequired();
      expect(getField()).not.toHaveAttribute('aria-invalid');
    }
    expect(field.email()).toHaveAttribute('type', 'email');
    expect(field.email()).toHaveAttribute('autocomplete', 'email');
    expect(field.name()).toHaveAttribute('autocomplete', 'name');
  });

  it('groups the fields in a form with an accessible name', () => {
    renderForm();

    expect(screen.getByRole('form', { name: 'Contact us' })).toBeInTheDocument();
  });
});

describe('ContactFormNative — validation on submit', () => {
  it('calls onSubmit with trimmed values when every field is valid', () => {
    const { onSubmit } = renderForm();

    fillForm({ name: '  Ada Lovelace ', email: ' ada@example.com', message: 'Hello there! ' });
    submit();

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith(validData);
  });

  it.each([
    { case: 'empty name', field: 'name', value: '', error: 'Name is required' },
    { case: 'whitespace name', field: 'name', value: '   ', error: 'Name is required' },
    { case: 'empty email', field: 'email', value: '', error: 'Email is required' },
    { case: 'email without @', field: 'email', value: 'not-an-email', error: 'Enter a valid email address' },
    { case: 'email without domain dot', field: 'email', value: 'ada@example', error: 'Enter a valid email address' },
    { case: 'empty message', field: 'message', value: '', error: 'Message is required' },
    { case: 'whitespace message', field: 'message', value: '\n  ', error: 'Message is required' },
  ] as const)('rejects $case with "$error"', ({ field: name, value, error }) => {
    const { onSubmit } = renderForm();

    fillForm({ ...validData, [name]: value });
    submit();

    expect(field[name]()).toHaveAttribute('aria-invalid', 'true');
    expect(field[name]()).toHaveAccessibleDescription(error);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('flags every invalid field at once, not just the first', () => {
    renderForm();

    submit();

    expect(field.name()).toBeInvalid();
    expect(field.email()).toBeInvalid();
    expect(field.message()).toBeInvalid();
  });
});

describe('ContactFormNative — error feedback for assistive tech', () => {
  it('moves focus to the first invalid field on a failed submit', () => {
    renderForm();

    fillForm({ ...validData, email: 'bad', message: '' });
    submit();

    expect(field.email()).toHaveFocus();
  });

  it('announces a summary of all errors in an alert region', () => {
    renderForm();

    submit();

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Please fix 3 errors');
    expect(alert).toHaveTextContent('Name is required');
    expect(alert).toHaveTextContent('Email is required');
    expect(alert).toHaveTextContent('Message is required');
  });

  it('uses singular wording for a single error', () => {
    renderForm();

    fillForm({ ...validData, name: '' });
    submit();

    expect(screen.getByRole('alert')).toHaveTextContent('Please fix 1 error');
  });

  it('shows no alert before the user has submitted', () => {
    renderForm();

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

describe('ContactFormNative — validation on blur', () => {
  it('shows a field error as soon as the user leaves an invalid field', () => {
    renderForm();

    type('email', 'bad');
    fireEvent.blur(field.email());

    expect(field.email()).toHaveAccessibleDescription('Enter a valid email address');
    expect(field.name()).not.toHaveAttribute('aria-invalid');
  });

  it('clears the field error on blur once the value is fixed', () => {
    renderForm();

    type('email', 'bad');
    fireEvent.blur(field.email());
    type('email', validData.email);
    fireEvent.blur(field.email());

    expect(field.email()).not.toHaveAttribute('aria-invalid');
    expect(field.email()).toBeValid();
  });

  it('does not flag an untouched empty field just because it was focused and left', () => {
    renderForm();

    fireEvent.blur(field.name());

    expect(field.name()).not.toHaveAttribute('aria-invalid');
  });
});

describe('ContactFormNative — after a successful submit', () => {
  it('announces success, resets the fields and clears the error summary', () => {
    renderForm();

    submit();
    fillForm(validData);
    submit();

    expect(screen.getByRole('status')).toHaveTextContent('Thanks! Your message has been sent.');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    for (const getField of Object.values(field)) expect(getField()).toHaveValue('');
  });
});

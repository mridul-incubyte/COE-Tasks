import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactForm, type ContactFormData } from '../Components/ContactForm';

afterEach(cleanup);

function fillForm(values: Partial<ContactFormData>) {
  if (values.name !== undefined) {
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: values.name } });
  }
  if (values.email !== undefined) {
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: values.email } });
  }
  if (values.message !== undefined) {
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: values.message } });
  }
}

function submit() {
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
}

const validData: ContactFormData = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hello there!',
};

describe('ContactForm', () => {
  it('renders all form fields and submit button', () => {
    render(<ContactForm onSubmit={() => {}} />);

    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument();
  });

  it('calls onSubmit with the entered values when the form is valid', () => {
    const onSubmit = vi.fn();
    render(<ContactForm onSubmit={onSubmit} />);

    fillForm(validData);
    submit();

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(validData);
  });

  it('shows a required error for every empty field and does not submit', () => {
    const onSubmit = vi.fn();
    render(<ContactForm onSubmit={onSubmit} />);

    submit();

    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Message is required')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('treats whitespace-only input as empty', () => {
    const onSubmit = vi.fn();
    render(<ContactForm onSubmit={onSubmit} />);

    fillForm({ ...validData, name: '   ' });
    submit();

    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows an error for an invalid email address and does not submit', () => {
    const onSubmit = vi.fn();
    render(<ContactForm onSubmit={onSubmit} />);

    fillForm({ ...validData, email: 'not-an-email' });
    submit();

    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('links each error to its field for screen readers', () => {
    render(<ContactForm onSubmit={() => {}} />);

    submit();

    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('Name is required');
  });

  it('clears a field error once the field is corrected and resubmitted', () => {
    const onSubmit = vi.fn();
    render(<ContactForm onSubmit={onSubmit} />);

    submit();
    fillForm(validData);
    submit();

    expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledWith(validData);
  });

  it('shows a confirmation and clears the fields after a successful submit', () => {
    render(<ContactForm onSubmit={() => {}} />);

    fillForm(validData);
    submit();

    expect(screen.getByRole('status')).toHaveTextContent('Thanks! Your message has been sent.');
    expect(screen.getByLabelText('Name')).toHaveValue('');
    expect(screen.getByLabelText('Email')).toHaveValue('');
    expect(screen.getByLabelText('Message')).toHaveValue('');
  });

  it('does not show a confirmation when validation fails', () => {
    render(<ContactForm onSubmit={() => {}} />);

    submit();

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});

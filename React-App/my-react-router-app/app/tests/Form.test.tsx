import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ContactForm from '../Components/ContactForm.tsx';

describe('ContactForm', () => {
  it('renders all form fields and a submit button', () => {
    render(<ContactForm />);

    expect(screen.getByLabelText("firstname")).toBeInTheDocument();
    expect(screen.getByLabelText("lastname")).toBeInTheDocument();
    expect(screen.getByLabelText("email")).toBeInTheDocument();
    expect(screen.getByLabelText("contact")).toBeInTheDocument();
    expect(screen.getByLabelText("dob")).toBeInTheDocument();

    expect(screen.getByRole('button', { name: "submit"})).toBeInTheDocument();
  });
});
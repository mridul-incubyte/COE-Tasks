import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ContactForm from '../Components/ContactForm';

describe('ContactForm', () => {
  it('renders all form fields and a submit button', () => {
    render(<ContactForm />);

    expect(screen.getByLabelText("FirstName")).toBeInTheDocument();
    expect(screen.getByLabelText("LastName")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Contact")).toBeInTheDocument();
    expect(screen.getByLabelText("Dob")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();

    expect(screen.getByRole('button', { name: "submit"})).toBeInTheDocument();
  });
});
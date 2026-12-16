import { useState, type ChangeEvent, type SubmitEvent } from "react";

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => void;
}

const emptyForm: ContactFormData = { name: "", email: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) errors.name = "Name is required";

  if (!values.email.trim()) errors.email = "Email is required";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter a valid email address";

  if (!values.message.trim()) errors.message = "Message is required";

  return errors;
}

export function ContactForm({ onSubmit }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [sent, setSent] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSent(false);
      return;
    }

    onSubmit(values);
    setValues(emptyForm);
    setSent(true);
  }

  function fieldProps(field: keyof ContactFormData) {
    const error = errors[field];
    return {
      id: field,
      name: field,
      value: values[field],
      onChange: handleChange,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${field}-error` : undefined,
    };
  }

  function fieldError(field: keyof ContactFormData) {
    const error = errors[field];
    return error ? <p id={`${field}-error`}>{error}</p> : null;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Name</label>
      <input type="text" {...fieldProps("name")} />
      {fieldError("name")}

      <label htmlFor="email">Email</label>
      <input type="email" {...fieldProps("email")} />
      {fieldError("email")}

      <label htmlFor="message">Message</label>
      <textarea {...fieldProps("message")} />
      {fieldError("message")}

      <button type="submit">Send</button>

      {sent && <p role="status">Thanks! Your message has been sent.</p>}
    </form>
  );
}

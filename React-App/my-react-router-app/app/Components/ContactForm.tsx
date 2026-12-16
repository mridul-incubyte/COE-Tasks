import { useState, type ChangeEvent, type FocusEvent, type SubmitEvent } from "react";

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

type FieldName = keyof ContactFormData;
type FieldElement = HTMLInputElement | HTMLTextAreaElement;
type ContactFormErrors = Partial<Record<FieldName, string>>;

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => void;
}

const FIELD_ORDER: FieldName[] = ["name", "email", "message"];
const emptyForm: ContactFormData = { name: "", email: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function trimAll(values: ContactFormData): ContactFormData {
  return { name: values.name.trim(), email: values.email.trim(), message: values.message.trim() };
}

function validate(values: ContactFormData): ContactFormErrors {
  const { name, email, message } = trimAll(values);
  const errors: ContactFormErrors = {};

  if (!name) errors.name = "Name is required";

  if (!email) errors.email = "Email is required";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email address";

  if (!message) errors.message = "Message is required";

  return errors;
}

export function ContactForm({ onSubmit }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [sent, setSent] = useState(false);

  function handleChange(event: ChangeEvent<FieldElement>) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  /** Validate on blur once the user has typed something, or to clear an existing error. */
  function handleBlur(event: FocusEvent<FieldElement>) {
    const field = event.target.name as FieldName;
    if (values[field] === "" && !errors[field]) return;

    const message = validate(values)[field];
    setErrors((current) => {
      const { [field]: _removed, ...rest } = current;
      return message ? { ...rest, [field]: message } : rest;
    });
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    const firstInvalid = FIELD_ORDER.find((field) => validationErrors[field]);
    if (firstInvalid) {
      setShowSummary(true);
      setSent(false);
      (event.currentTarget.elements.namedItem(firstInvalid) as FieldElement).focus();
      return;
    }

    onSubmit(trimAll(values));
    setValues(emptyForm);
    setShowSummary(false);
    setSent(true);
  }

  function fieldProps(field: FieldName) {
    const error = errors[field];
    return {
      id: field,
      name: field,
      value: values[field],
      required: true,
      onChange: handleChange,
      onBlur: handleBlur,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${field}-error` : undefined,
    };
  }

  function fieldError(field: FieldName) {
    const error = errors[field];
    return error ? <p id={`${field}-error`}>{error}</p> : null;
  }

  const errorMessages = FIELD_ORDER.flatMap((field) => errors[field] ?? []);

  return (
    <form aria-label="Contact us" onSubmit={handleSubmit} noValidate>
      {showSummary && errorMessages.length > 0 && (
        <div role="alert">
          <p>
            Please fix {errorMessages.length} {errorMessages.length === 1 ? "error" : "errors"}:
          </p>
          <ul>
            {errorMessages.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <label htmlFor="name">Name</label>
      <input type="text" autoComplete="name" {...fieldProps("name")} />
      {fieldError("name")}

      <label htmlFor="email">Email</label>
      <input type="email" autoComplete="email" {...fieldProps("email")} />
      {fieldError("email")}

      <label htmlFor="message">Message</label>
      <textarea {...fieldProps("message")} />
      {fieldError("message")}

      <button type="submit">Send</button>

      {sent && <p role="status">Thanks! Your message has been sent.</p>}
    </form>
  );
}

import { useState, type FocusEvent, type SubmitEvent } from "react";
import { type ContactFormData } from "./ContactForm";

interface ContactFormNativeProps {
  onSubmit: (data: ContactFormData) => void;
}

type FieldName = keyof ContactFormData;
type FieldElement = HTMLInputElement | HTMLTextAreaElement;
type Errors = Partial<Record<FieldName, string>>;

const FIELDS: { name: FieldName; label: string }[] = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email" },
  { name: "message", label: "Message" },
];

const EMAIL_PATTERN = "[^\\s@]+@[^\\s@]+\\.[^\\s@]+";

/** Turns the browser's ValidityState into a user-facing message. */
function messageFor(element: FieldElement, label: string): string {
  if (element.validity.valueMissing || !element.value.trim()) return `${label} is required`;
  if (element.validity.typeMismatch || element.validity.patternMismatch) {
    return `Enter a valid ${label.toLowerCase()} address`;
  }
  return "";
}

/** Validates one field and keeps the native validity state in sync, so :invalid styling works too. */
function checkField(element: FieldElement, label: string): string {
  element.setCustomValidity("");
  const message = messageFor(element, label);
  element.setCustomValidity(message);
  return message;
}

export function ContactFormNative({ onSubmit }: ContactFormNativeProps) {
  const [errors, setErrors] = useState<Errors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [sent, setSent] = useState(false);

  /** Validate on blur once the user has typed something, or to clear an existing error. */
  function handleBlur(event: FocusEvent<FieldElement>) {
    const element = event.currentTarget;
    const name = element.name as FieldName;
    if (element.value === "" && !errors[name]) return;

    const label = FIELDS.find((field) => field.name === name)!.label;
    const message = checkField(element, label);
    setErrors((current) => {
      const { [name]: _removed, ...rest } = current;
      return message ? { ...rest, [name]: message } : rest;
    });
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    const nextErrors: Errors = {};
    let firstInvalid: FieldElement | undefined;
    for (const { name, label } of FIELDS) {
      const element = form.elements.namedItem(name) as FieldElement;
      const message = checkField(element, label);
      if (message) {
        nextErrors[name] = message;
        firstInvalid ??= element;
      }
    }
    setErrors(nextErrors);

    if (firstInvalid) {
      setShowSummary(true);
      setSent(false);
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    onSubmit({
      name: String(data.get("name")).trim(),
      email: String(data.get("email")).trim(),
      message: String(data.get("message")).trim(),
    });
    form.reset();
    setShowSummary(false);
    setSent(true);
  }

  function fieldProps(name: FieldName) {
    const error = errors[name];
    return {
      id: `native-${name}`,
      name,
      required: true,
      onBlur: handleBlur,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `native-${name}-error` : undefined,
    };
  }

  function fieldError(name: FieldName) {
    const error = errors[name];
    return error ? <p id={`native-${name}-error`}>{error}</p> : null;
  }

  const errorMessages = FIELDS.flatMap(({ name }) => errors[name] ?? []);

  return (
    <form aria-label="Contact us" noValidate onSubmit={handleSubmit}>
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

      <label htmlFor="native-name">Name</label>
      <input type="text" autoComplete="name" {...fieldProps("name")} />
      {fieldError("name")}

      <label htmlFor="native-email">Email</label>
      <input type="email" autoComplete="email" pattern={EMAIL_PATTERN} {...fieldProps("email")} />
      {fieldError("email")}

      <label htmlFor="native-message">Message</label>
      <textarea {...fieldProps("message")} />
      {fieldError("message")}

      <button type="submit">Send</button>

      {sent && <p role="status">Thanks! Your message has been sent.</p>}
    </form>
  );
}

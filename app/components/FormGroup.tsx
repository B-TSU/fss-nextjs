interface FormGroupProps {
  label: string;
  id: string;
  name: string;
  type?: "text" | "email";
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
  required?: boolean;
}

export default function FormGroup({
  label,
  id,
  name,
  type = "text",
  autoComplete,
  placeholder,
  hint,
  required = false,
}: FormGroupProps) {
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div className="form-group">
      <label htmlFor={id}>
        {label}{" "}
        {required && <span aria-hidden="true" className="required-marker">*</span>}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        autoComplete={autoComplete}
        required={required}
        aria-required={required}
        aria-describedby={hintId}
        placeholder={placeholder}
      />
      {hint && <span id={hintId} className="field-hint">{hint}</span>}
    </div>
  );
}

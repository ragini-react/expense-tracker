import React from 'react';

interface FormFieldProps {
  label: string;
  id: string;
  name: string;
  type: 'text' | 'number' | 'date' | 'file';
  value?: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  min?: string;
  step?: string;
  placeholder?: string;
  className?: string;
}

const FormField: React.FC<FormFieldProps> = React.memo(({
  label,
  id,
  name,
  type,
  value,
  onChange,
  required = false,
  min,
  step,
  placeholder,
  className = ""
}) => {
  return (
    <div className={className}>
      <label htmlFor={id}>{label}</label>
      <input
        style={{ padding: '10px' }}
        type={type}
        id={id}
        name={name}
        value={value || ''}
        onChange={onChange}
        required={required}
        min={min}
        step={step}
        placeholder={placeholder}
      />
    </div>
  );
});

FormField.displayName = 'FormField';

export default FormField;

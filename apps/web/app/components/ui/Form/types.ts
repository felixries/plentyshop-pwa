export type FormPasswordProps = {
  minlength?: string;
  pattern?: string;
};

export type FieldValidationStatus = 'valid' | 'invalid' | 'none';

export type FormStatusInputProps = {
  /** Controls the inline status icon: green check (valid), red cross (invalid) or none. */
  status?: FieldValidationStatus;
  /** Mirrors SfInput's invalid state (red border). */
  invalid?: boolean;
};

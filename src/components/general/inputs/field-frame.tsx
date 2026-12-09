import { ReactNode } from 'react';

type Props = {
  label?: string;
  required?: boolean;
  error?: string;
  errorId?: string;
  className?: string;
  children: ReactNode;
};

const FieldFrame = ({ label, required, error, errorId, className = '', children }: Props) => (
  <label className={`flex flex-col gap-1.5 ${className}`}>
    {label && (
      <span className="font-sans text-sm font-medium text-ink">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </span>
    )}
    {children}
    {error && <span id={errorId} className="font-sans text-sm text-danger">{error}</span>}
  </label>
);

export default FieldFrame;

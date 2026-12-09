import Link from 'next/link';
import { Form } from 'formik';
import { ComponentProps, ReactNode } from 'react';
import Alert from 'components/general/alert';

export const authButtonClass = 'flex h-12 cursor-pointer items-center justify-center rounded-control border-0 bg-primary px-5 font-sans text-base font-semibold text-white no-underline hover:bg-primary-hover disabled:cursor-default disabled:opacity-60';

export const AuthForm = ({ className = '', ...props }: ComponentProps<typeof Form>) => (
  <Form noValidate {...props} className={`flex flex-col gap-5 ${className}`} />
);

export const AuthSubmitButton = ({ disabled, children }: { disabled?: boolean; children: ReactNode }) => (
  <button type="submit" disabled={disabled} className={`${authButtonClass} mt-1 w-full`}>
    {children}
  </button>
);

export const AuthErrors = ({ errors }: { errors?: string[] }) => (
  errors?.length ? <Alert tone="error">{errors.map(error => <p key={error} className="m-0">{error}</p>)}</Alert> : null
);

export const AuthLink = (props: ComponentProps<typeof Link>) => (
  <Link {...props} className="font-semibold text-primary no-underline hover:underline" />
);

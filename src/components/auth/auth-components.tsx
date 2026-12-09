import Link from 'next/link';
import { Form } from 'formik';
import { ComponentProps, ReactNode } from 'react';

export const authButtonClass = 'flex h-12 cursor-pointer items-center justify-center rounded-control border-0 bg-primary px-5 font-sans text-base font-semibold text-white no-underline hover:bg-primary-hover disabled:cursor-default disabled:opacity-60';

export const AuthForm = ({ className = '', ...props }: ComponentProps<typeof Form>) => (
  <Form noValidate {...props} className={`flex flex-col gap-5 ${className}`} />
);

export const AuthSubmitButton = ({ disabled, children }: { disabled?: boolean; children: ReactNode }) => (
  <button type="submit" disabled={disabled} className={`${authButtonClass} mt-1 w-full`}>
    {children}
  </button>
);

export const AuthAlert = ({ tone, children }: { tone: 'error' | 'success'; children: ReactNode }) => (
  <div
    role={tone === 'error' ? 'alert' : 'status'}
    className={`rounded-control px-4 py-3 text-[15px] ${tone === 'error' ? 'bg-danger-tint text-danger' : 'bg-tint text-ink'}`}
  >
    {children}
  </div>
);

export const AuthErrors = ({ errors }: { errors?: string[] }) => (
  errors?.length ? <AuthAlert tone="error">{errors.map(error => <p key={error} className="m-0">{error}</p>)}</AuthAlert> : null
);

export const AuthLink = (props: ComponentProps<typeof Link>) => (
  <Link {...props} className="font-semibold text-primary no-underline hover:underline" />
);

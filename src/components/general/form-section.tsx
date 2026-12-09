import { ReactNode } from 'react';

type Props = { title: string; description?: string; children: ReactNode };

const FormSection = ({ title, description, children }: Props) => (
  <section className="flex flex-col gap-4 py-6 first:pt-0">
    <div>
      <h2 className="m-0 text-base font-semibold text-ink">{title}</h2>
      {description && <p className="m-0 mt-1 text-sm text-muted">{description}</p>}
    </div>
    {children}
  </section>
);

export default FormSection;

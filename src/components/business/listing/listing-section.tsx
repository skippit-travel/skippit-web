import { ReactNode } from 'react';

type Props = {
  title: string;
  description?: string;
  children: ReactNode;
};

const ListingSection = ({ title, description, children }: Props) => (
  <section className="flex flex-col gap-4 border-b border-line py-8 font-sans first:pt-0 last:border-b-0">
    <div>
      <h2 className="m-0 font-display text-xl font-semibold tracking-tight text-ink">{title}</h2>
      {description && <p className="m-0 mt-1.5 text-[15px] leading-relaxed text-muted">{description}</p>}
    </div>
    {children}
  </section>
);

export default ListingSection;

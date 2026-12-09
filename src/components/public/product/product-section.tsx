import { ReactNode } from 'react';

type Props = {
  title?: string;
  children: ReactNode;
};

const ProductSection = ({ title, children }: Props) => (
  <section className="py-8 first:pt-0">
    {title && <h2 className="m-0 mb-5 font-display text-2xl font-semibold tracking-tight text-ink">{title}</h2>}
    {children}
  </section>
);

export default ProductSection;

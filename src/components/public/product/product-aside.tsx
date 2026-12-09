import { ReactNode } from 'react';

const ProductAside = ({ children }: { children: ReactNode }) => (
  <aside className="lg:sticky lg:top-6">{children}</aside>
);

export default ProductAside;

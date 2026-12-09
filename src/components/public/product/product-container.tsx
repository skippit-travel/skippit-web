import { ReactNode } from 'react';

const ProductContainer = ({ children }: { children: ReactNode }) => (
  <div className="grid items-start gap-12 pb-24 lg:grid-cols-[minmax(0,1fr)_380px] lg:pb-0">{children}</div>
);

export default ProductContainer;

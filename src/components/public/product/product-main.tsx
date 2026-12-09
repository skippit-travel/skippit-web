import { ReactNode } from 'react';

const ProductMain = ({ children }: { children: ReactNode }) => (
  <div className="flex min-w-0 flex-col divide-y divide-line">{children}</div>
);

export default ProductMain;

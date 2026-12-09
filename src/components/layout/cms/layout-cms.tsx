import type { ReactNode } from 'react';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import AsideCms from 'components/layout/cms/aside-cms';

type Props = {
  title: string;
  children: ReactNode;
};

const LayoutCms = ({ title, children }: Props) => (
  <LayoutDefault title={title}>
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
      <AsideCms />
      <div className="min-w-0 flex-1">
        <LayoutTitle title={title} />
        {children}
      </div>
    </div>
  </LayoutDefault>
);

export default LayoutCms;

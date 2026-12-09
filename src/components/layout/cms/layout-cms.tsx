import type { ReactNode } from 'react';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import AsideCms from 'components/layout/cms/aside-cms';

type Props = {
  title: string;
  children: ReactNode;
};

const LayoutCms = ({ title, children }: Props) => (
  <LayoutDefault title={title} fullWidth>
    <div className="flex flex-1 flex-col lg:flex-row">
      <AsideCms />
      <div className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <LayoutTitle title={title} />
        {children}
      </div>
    </div>
  </LayoutDefault>
);

export default LayoutCms;

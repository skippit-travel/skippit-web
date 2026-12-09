import { ReactNode } from 'react';
import LayoutDefault from 'components/layout/layout-default';
import LayoutTitle from 'components/layout/layout-title';
import Breadcrumb from 'components/general/breadcrumb/breadcrumb';

type Props = { title: string; breadcrumb?: ReactNode; children: ReactNode };

const SettingsLayout = ({ title, breadcrumb = <Breadcrumb />, children }: Props) => (
  <LayoutDefault>
    <div className="mx-auto w-full max-w-3xl">
      {breadcrumb}
      <LayoutTitle title={title} />
      {children}
    </div>
  </LayoutDefault>
);

export default SettingsLayout;

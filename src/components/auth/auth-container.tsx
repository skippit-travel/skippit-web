import Image from 'next/image';
import { ReactNode } from 'react';
import LayoutDefault from 'components/layout/layout-default';

type AuthContainerProps = {
  title: string;
  subtitle?: ReactNode;
  children?: ReactNode;
};

const AuthContainer = ({ title, subtitle, children }: AuthContainerProps) => (
  <LayoutDefault fullWidth>
    <div className="grid flex-1 lg:grid-cols-2">
      <div className="flex justify-center px-4 py-12 sm:px-6 lg:items-center lg:py-16">
        <div className="w-full max-w-[420px]">
          <h1 className="m-0 font-display text-4xl font-semibold tracking-tight text-ink">{title}</h1>
          {subtitle && <p className="m-0 mt-3 text-base text-muted">{subtitle}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
      <div className="relative m-4 ml-0 hidden overflow-hidden rounded-panel lg:block">
        <Image src="/img/home-1920.webp" alt="" fill priority sizes="50vw" className="object-cover" />
      </div>
    </div>
  </LayoutDefault>
);

export default AuthContainer;

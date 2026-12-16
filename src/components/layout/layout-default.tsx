import Head from 'next/head';
import { ReactNode } from 'react';
import { useAuthenticated } from 'auth/auth-store';
import Header from 'components/layout/header/header';
import Footer from 'components/layout/footer/footer';

type Props = {
  title?: string;
  description?: string;
  isBusinessView?: boolean;
  hideFooter?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
  className?: string;
  children: ReactNode;
};

const LayoutDefault = ({
  title = 'Skippit',
  description,
  isBusinessView = false,
  hideFooter = false,
  fullWidth = false,
  fullHeight = false,
  className = '',
  children,
}: Props) => {
  const { initialized, isAuthenticated, authorities } = useAuthenticated();
  const width = fullWidth ? '' : `mx-auto max-w-page px-4 sm:px-6 lg:px-12 ${hideFooter ? '' : 'py-8 lg:py-10'}`;
  return (
    <div className={`flex flex-col bg-white font-sans text-body ${fullHeight ? 'h-dvh' : 'min-h-screen'} ${className}`}>
      <Head>
        <title>{title}</title>
        {description && <meta name="description" content={description} />}
      </Head>
      <Header isAuthenticated={isAuthenticated} authorities={authorities} isBusinessView={isBusinessView} initialized={initialized} />
      <main className={`flex w-full flex-1 flex-col ${fullHeight ? 'min-h-0 overflow-hidden' : ''} ${width}`}>{children}</main>
      {!hideFooter && <Footer isAuthenticated={isAuthenticated} authorities={authorities} />}
    </div>
  );
};

export default LayoutDefault;

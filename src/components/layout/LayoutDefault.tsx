import Head from 'next/head';
import { ReactNode } from 'react';
import { useAuthenticated } from 'auth';
import Header from 'components/layout/header/Header';
import Footer from 'components/layout/footer/Footer';
import styles from 'components/layout/LayoutDefault.module.scss';

type Props = {
  title?: string;
  isBusinessView?: boolean;
  hideFooter?: boolean;
  fullWidth?: boolean;
  fullHeight?: boolean;
  className?: string;
  children: ReactNode;
};

const LayoutDefault = ({
  title = 'Skippit',
  isBusinessView = false,
  hideFooter = false,
  fullWidth,
  fullHeight = false,
  className = '',
  children
}: Props) => {
  const { initialized, isAuthenticated, authorities } = useAuthenticated();
  const fullWidthClass = fullWidth ? styles.fullWidth : '';
  const fullHeightClass = fullHeight ? styles.fullHeight : '';
  const hideFooterClass = hideFooter ? styles.hideFooter : '';
  return (
    <div className={`${styles.container} ${className}`}>
      <Head>
        <title>{title}</title>
      </Head>
      <div className={styles.headerContainer}>
        <Header
          isAuthenticated={isAuthenticated}
          authorities={authorities}
          isBusinessView={isBusinessView}
        />
      </div>
      <main className={`${styles.main} ${fullWidthClass} ${fullHeightClass} ${hideFooterClass}`}>
        {initialized && children}
      </main>
      {!hideFooter &&
        <Footer isAuthenticated={isAuthenticated} authorities={authorities} />
      }
    </div>
  );
};

export default LayoutDefault;

import Head from 'next/head';
import type { ReactNode } from 'react';
import { useAuthenticated } from 'auth/auth-store';
import Header from 'components/layout/header/header';
import Footer from 'components/layout/footer/footer';
import AsideCms from 'components/layout/cms/aside-cms';
import styles from 'components/layout/cms/layout-cms.module.scss';

type Props = {
  title?: string;
  children: ReactNode;
};

const LayoutCms = ({ title = 'Skippit', children }: Props) => {
  const { isAuthenticated, authorities } = useAuthenticated();
  return (
    <div className={styles.layout}>
      <Head>
        <title>{title}</title>
      </Head>
      <div className={styles.header}>
        <Header isAuthenticated={isAuthenticated} authorities={authorities} />
      </div>
      <AsideCms className={styles.aside} />
      <main className={styles.main}>
        {children}
      </main>
      <div className={styles.footer}>
        <Footer isAuthenticated={isAuthenticated} authorities={authorities} />
      </div>
    </div>
  );
};

export default LayoutCms;

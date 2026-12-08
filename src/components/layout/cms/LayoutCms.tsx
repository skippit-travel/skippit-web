import Head from 'next/head';
import type { ReactNode } from 'react';
import { useAuthenticated } from 'auth/auth-store';
import Header from 'components/layout/header/Header';
import Footer from 'components/layout/footer/Footer';
import AsideCms from 'components/layout/cms/AsideCms';
import styles from 'components/layout/cms/LayoutCms.module.scss';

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
      <Header
        isAuthenticated={isAuthenticated}
        authorities={authorities}
        className={styles.header}
      />
      <AsideCms className={styles.aside} />
      <main className={styles.main}>
        {children}
      </main>
      <Footer isAuthenticated={isAuthenticated} className={styles.footer} />
    </div>
  );
};

export default LayoutCms;

import Head from 'next/head';
import PropTypes from 'prop-types';
import { useAuthenticated } from 'auth';
import Header from 'components/layout/header/Header';
import Footer from 'components/layout/footer/Footer';
import AsideCms from 'components/layout/cms/AsideCms';
import styles from 'components/layout/cms/LayoutCms.module.css';

const LayoutCms = ({ title = 'Skippit', children }) => {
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

LayoutCms.propTypes = {
  title: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.element, PropTypes.string]).isRequired,
};

export default LayoutCms;

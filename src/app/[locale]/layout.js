import { useLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import Footer from './Footer';
import 'styles/global.css';
import 'styles/theme.light.css';
import styles from './layout.module.scss';

export default function LocaleLayout({children, params}) {
  // const locale = useLocale();

  // Show a 404 error if the user requests an unknown locale
  // if (params.locale !== locale) {
  //   notFound();
  // }

  return (
    // <html lang={locale}>
    <html>
      <head>
        <title>Skippit</title>
      </head>
      <body data-theme="light">
        <div className={styles.Container}>
          {/*<Head>*/}
          {/*  <title>{title}</title>*/}
          {/*</Head>*/}
          {/*<HeaderContainerSC>*/}
          {/*  <Header*/}
          {/*    isAuthenticated={isAuthenticated}*/}
          {/*    authorities={authorities}*/}
          {/*    t={t}*/}
          {/*  />*/}
          {/*</HeaderContainerSC>*/}
          <main className={styles.Main}>
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
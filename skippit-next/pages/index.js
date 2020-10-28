import styled from 'styled-components';
import Head from 'next/head';

import Header from 'components/header/Header';
import Footer from 'components/footer/Footer';
import Hero from 'modules/hero/Hero';

const MainSC = styled.main`
  padding: 2em;
  text-align: center;
  min-height: 80vh;
`;

export default function Home() {
  return (
    <>
      <Head>
        <title>Skippit</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      <MainSC>
        <Hero />
      </MainSC>
      <Footer />
    </>
  );
}

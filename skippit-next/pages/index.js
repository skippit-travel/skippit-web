import styled from 'styled-components';
import Head from 'next/head';

import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Hero from '../modules/Hero/Hero';

const Main = styled.main`
  padding: 2em;
  text-align: center;
  min-height: 80vh;
`;

export default function Home() {
  return (
    <div>
      <Head>
        <title>Skippit</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      <Main>
        <Hero />
      </Main>
      <Footer />
    </div>
  );
}

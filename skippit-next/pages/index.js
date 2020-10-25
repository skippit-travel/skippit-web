import styled from 'styled-components';
import Head from 'next/head';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Form from '../components/Form/Form';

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
      <Form />

      <Main>
        <h1>
          Welcome to Skippit
        </h1>
      </Main>
      <Footer />
    </div>
  );
}

import styled from 'styled-components';
import Head from 'next/head';
import Container from '@material-ui/core/Container';

import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Typography from '../components/Typography/Typography';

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
        <Container>
          <Typography color="inherit" align="center" variant="h2" marked="center">
            Welcome to Skippit
          </Typography>
        </Container>
      </Main>
      <Footer />
    </div>
  );
}

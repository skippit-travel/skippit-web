import React from 'react';
import Head from 'next/head';
import Header from '../components/Header/Header';
import Form from '../components/Form/Form';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Skippit</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      <Form />

      <main>
        <h1>
          Welcome to Skippit
        </h1>
      </main>
    </div>
  );
}

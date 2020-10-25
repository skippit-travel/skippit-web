import React from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';
import Header from '../components/Header/Header';
import Form from '../components/Form/Form';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Skippit</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      <Form />

      <main className={styles.main}>
        <h1 className={styles.title}>
          Welcome to Skippit
        </h1>
      </main>
    </div>
  );
}

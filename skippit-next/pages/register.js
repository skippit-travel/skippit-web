import React from 'react';
import Head from 'next/head';
import styles from '../styles/Register.module.css';

export default function Register() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Skippit - Register</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
    </div>
  )
}

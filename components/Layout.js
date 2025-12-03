import React from 'react';
import Head from 'next/head';
import Sidebar from './Sidebar';

const Layout = ({ children, title = 'Expensio' }) => {
  return (
    <div className="app-container">
      <Head>
        <title>{title}</title>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Sidebar />

      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;

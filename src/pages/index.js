import React from 'react';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import MiniSearchAccounts from 'components/public/search/MiniSearchAccounts';

export default function Home() {
  return (
    <LayoutDefault>
      <Typography color="inherit" align="center" variant="h2" marked="center">
        Welcome to Skippit
      </Typography>
      <MiniSearchAccounts />
    </LayoutDefault>
  );
}

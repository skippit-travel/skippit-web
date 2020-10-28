import React from 'react';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';

export default function Home() {
  return (
    <LayoutDefault>
      <Typography color="inherit" align="center" variant="h2" marked="center">
        Welcome to Skippit
      </Typography>
    </LayoutDefault>
  );
}

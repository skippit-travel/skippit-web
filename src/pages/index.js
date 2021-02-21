import React from 'react';
import useI18n from 'i18n/useI18n';
import useSearch from 'components/public/search/useSearch';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import MiniSearchAccounts from 'components/public/search/MiniSearchAccounts';
import InfoBanners from 'components/layout/infobanners/InfoBanners';

export default function Home() {
  const { t } = useI18n();
  const { options, filters, onSearch } = useSearch();
  return (
    <LayoutDefault>
      <Typography color="inherit" align="center" variant="h2" marked="center">
        Welcome to Skippit
      </Typography>
      <InfoBanners />
      <MiniSearchAccounts
        areaGroups={options.areaGroups}
        filters={filters}
        onSearch={onSearch}
        t={t}
      />
    </LayoutDefault>
  );
}

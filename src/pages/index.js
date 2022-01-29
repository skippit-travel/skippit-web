import React from 'react';
import useI18n from 'i18n/useI18n';
import useSearch from 'components/public/search/useSearch';
import LayoutDefault from 'components/layout/LayoutDefault';
import MiniSearchAccounts from 'components/public/search/MiniSearchAccounts';
import InfoBanners from 'components/layout/infobanners/InfoBanners';

export default function Home() {
  const { t } = useI18n();
  const { options, filters, onSearch } = useSearch();
  return (
    <LayoutDefault fullwidth>
      <MiniSearchAccounts
        locations={options.locations}
        licenceTypes={options.licenceTypes}
        filters={filters}
        onSearch={onSearch}
        t={t}
      />
      <InfoBanners />
    </LayoutDefault>
  );
}

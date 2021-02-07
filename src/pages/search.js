import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import DataGrid from 'components/general/DataGrid';
import MiniSearchAccounts from 'components/public/search/MiniSearchAccounts';
import BusinessProfileTeaser from 'components/public/profile/BusinessProfileTeaser';

const SearchBusinessAccounts = () => {
  const router = useRouter();
  const { date, days, types } = router.query;
  const [search, setSearch] = useState([]);
  const [totalItems, setTotalItems] = useState(undefined);

  const loadPage = useCallback(async (page = 0) => {
    const res = await ajaxService.get(Backend.SEARCH_BUSINESS_ACCOUNTS, { date, days, types, page });
    setSearch(res.data.content);
    setTotalItems(res.data.totalElements);
  }, [date, days, types]);

  useEffect(() => {
    loadPage();
  }, [loadPage]);

  return (
    <LayoutDefault>
      {/*<MiniSearchAccounts />*/}
      <DataGrid
        data={search}
        totalItems={totalItems}
        loadPage={loadPage}
        render={item => (
          <BusinessProfileTeaser
            account={item}
            params={router.query}
          />
        )}
      />
    </LayoutDefault>
  );
};

export default SearchBusinessAccounts;

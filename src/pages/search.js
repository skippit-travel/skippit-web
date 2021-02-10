import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import DataGrid from 'components/general/DataGrid';
import MiniSearchAccounts from 'components/public/search/MiniSearchAccounts';
import BusinessProfileTeaser from 'components/public/profile/BusinessProfileTeaser';
import styled from 'styled-components';

const GridContainerSC = styled.section`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  grid-gap: 1.5rem;
`;

const SearchBusinessAccounts = () => {
  const router = useRouter();
  const { date, days, types } = router.query;
  const [search, setSearch] = useState([]);
  const [totalItems, setTotalItems] = useState(undefined);

  const loadPage = useCallback(async (page = 0) => {
    const res = await ajaxService.get(Backend.SEARCH_BUSINESS_ACCOUNTS, { date, days, types, page });
    // TODO: Fix this. It's for debugging.
    // setSearch(res.data.content);
    setSearch(Array(10).fill(...res.data.content).map((item, index) => ({ ...item, id: index })));
    setTotalItems(res.data.totalElements);
  }, [date, days, types]);

  useEffect(() => {
    loadPage();
  }, [loadPage]);

  return (
    <LayoutDefault>
      {/*<MiniSearchAccounts />*/}
      {/*<DataGrid*/}
      {/*  data={search}*/}
      {/*  totalItems={totalItems}*/}
      {/*  loadPage={loadPage}*/}
      {/*  render={item => (*/}
      {/*    <BusinessProfileTeaser*/}
      {/*      account={item}*/}
      {/*      params={router.query}*/}
      {/*    />*/}
      {/*  )}*/}
      {/*/>*/}
      <GridContainerSC>
        {
          search?.map(item => (
            <BusinessProfileTeaser
              key={item.id}
              account={item}
              params={router.query}
            />
          ))
        }
      </GridContainerSC>
    </LayoutDefault>
  );
};

export default SearchBusinessAccounts;

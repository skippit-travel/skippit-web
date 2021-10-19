import React, { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import { Form, Formik } from 'formik';
import { transformProfileTeaser } from 'utils/transform/transform-profile';
import { DateRangeField, SelectField } from 'components/general/fields';
import useSearch from 'components/public/search/useSearch';
import LayoutDefault from 'components/layout/LayoutDefault';
import Button from 'components/general/button/Button';
import BusinessProfileTeaser from 'components/public/profile/BusinessProfileTeaser';
import styled from 'styled-components';
import mediaQueries from 'utils/media-queries';

const SearchContainerSC = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  ${mediaQueries.desktop`
    height: auto;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: ${props => props.theme.space.large};
  `};
`;
const AsideSC = styled.aside`
  ${mediaQueries.desktop`
    width: 300px;
  `};
`;
const ResultsSC = styled.div`
  ${mediaQueries.desktop`
    flex: 1;
  `};
`;
const DateRangeFieldSC = styled.div`
  margin-bottom: ${props => props.theme.space.small};
`;
const SelectFieldSC = styled(SelectField)`
  && {
    margin-bottom: ${props => props.theme.space.small};
  }
`;
const GridContainerSC = styled.section`
  width: 100%;
  display: grid;
  grid-gap: ${props => props.theme.space.medium};
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
`;
const PaginationSC = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.space.medium};
`;
const UpdateSC = styled(Button)`
  width: 100%;
`;
const NoResultsSC = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;
const NoResultTextSC = styled.span`
  color: #c3c3c3;
  text-align: center;
  line-height: 1.5;
  font-size: ${({ theme }) => theme.font.size.large};
  //text-shadow: 1px 1px 5px #ddd;
`;

const SearchBusinessAccounts = () => {
  const { t } = useI18n();
  const router = useRouter();
  const { options, filters, onSearch } = useSearch();
  const [isDateOpen, setDateOpen] = useState(false);
  const [search, setSearch] = useState(undefined);
  const [pagination, setPagination] = useState({ hasMore: false, page: 0 });

  async function loadPage(searchFilters, page = 0) {
    const res = await ajaxService.get(Backend.SEARCH_PROFILES, { ...searchFilters, page });
    setSearch(state => [...(page === 0 ? [] : state), ...res.data.content.map(teaser => transformProfileTeaser(teaser))]);
    setPagination({
      hasMore: !res.data.last,
      page: res.data.number,
    });
  }

  useEffect(() => {
    loadPage(filters);
  }, [filters]);

  return (
    <LayoutDefault>
      <SearchContainerSC>
        <AsideSC>
          <Formik
            initialValues={{
              from: filters.from ? new Date(filters.from) : null,
              to: filters.to ? new Date(filters.to) : null,
              licenceType: filters.licenceType || '',
              location: filters.location || '',
              languages: filters.languages || [],
            }}
            onSubmit={onSearch}
            enableReinitialize
          >
            {
              () => (
                <Form>
                  <DateRangeFieldSC>
                    <DateRangeField
                      startName="from"
                      endName="to"
                      startLabel={t('public.search.filters.check-in')}
                      endLabel={t('public.search.filters.check-out')}
                      disablePast
                      open={isDateOpen}
                      onOpen={() => setDateOpen(true)}
                      onClose={() => setDateOpen(false)}
                    />
                  </DateRangeFieldSC>
                  {
                    options?.locations?.length > 0 && (
                      <SelectFieldSC
                        name="location"
                        label={t('public.search.filters.location')}
                        options={options.locations}
                      />
                    )
                  }
                  {
                    options?.licenceTypes?.length > 0 && (
                      <SelectFieldSC
                        name="licenceType"
                        label={t('public.search.filters.licence-type')}
                        options={options.licenceTypes}
                      />
                    )
                  }
                  {
                    options?.languages?.length > 0 && (
                      <SelectFieldSC
                        multiple
                        name="languages"
                        label={t('public.search.filters.languages')}
                        options={options.languages}
                      />
                    )
                  }
                  <UpdateSC
                    type="submit"
                    color="primary"
                    variant="contained"
                  >
                    {t('search.filters.submit')}
                  </UpdateSC>
                </Form>
              )
            }
          </Formik>
        </AsideSC>
        {
          search?.length === 0 && (
            <NoResultsSC>
              <NoResultTextSC>
                {t('public.search.no.result')}
              </NoResultTextSC>
            </NoResultsSC>
          )
        }
        {
          !!search?.length && (
            <ResultsSC>
              <GridContainerSC>
                {
                  search?.map(item => (
                    <BusinessProfileTeaser
                      key={item.id}
                      account={item}
                      params={router.query}
                      t={t}
                    />
                  ))
                }
              </GridContainerSC>
              {
                pagination.hasMore && (
                  <PaginationSC>
                    <Button
                      color="primary"
                      variant="contained"
                      onClick={() => loadPage(filters, pagination.page + 1)}
                    >
                      {t('search.load.more')}
                    </Button>
                  </PaginationSC>
                )
              }
            </ResultsSC>
          )
        }
      </SearchContainerSC>
    </LayoutDefault>
  );
};

export default SearchBusinessAccounts;

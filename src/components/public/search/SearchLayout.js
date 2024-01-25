import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import Button from 'components/general/button/Button';
import LayoutDefault from 'components/layout/LayoutDefault';
import { DateRangeField, SelectField } from 'components/general/fields';
import { useSearch, useSearchOptions, useSearchFilters } from 'components/public/search/search-hooks';
import styled from 'styled-components';

const SearchContainerSC = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  ${({ theme }) => theme.media.laptop`
    height: auto;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: ${props => props.theme.space.large};
  `};
`;
const AsideSC = styled.aside`
  ${({ theme }) => theme.media.laptop`
    width: 300px;
  `};
`;
const FiltersSC = styled.div`
  ${({ theme }) => theme.media.laptop`
    width: 300px;
    position: fixed;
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
const UpdateSC = styled(Button)`
  width: 100%;
`;

const SearchLayout = ({ children }) => {
  const { t } = useI18n();
  const onSearch = useSearch();
  const filters = useSearchFilters();
  const options = useSearchOptions();
  const [isDateOpen, setDateOpen] = useState(false);
  return (
    <LayoutDefault>
      <SearchContainerSC>
        <AsideSC>
          <FiltersSC>
            <Formik
              initialValues={{
                from: filters.from ? new Date(filters.from) : null,
                to: filters.to ? new Date(filters.to) : null,
                licenceTypes: filters.licenceTypes || [],
                locations: filters.locations || [],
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
                          name="locations"
                          label={t('public.search.filters.location')}
                          options={options.locations}
                        />
                      )
                    }
                    {
                      options?.licenceTypes?.length > 0 && (
                        <SelectFieldSC
                          multiple
                          name="licenceTypes"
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
          </FiltersSC>
        </AsideSC>

        { children }

      </SearchContainerSC>
    </LayoutDefault>
  );
};

export default SearchLayout;

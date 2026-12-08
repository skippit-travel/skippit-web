import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import Product from 'utils/vars/Product';
import { useState, ReactNode } from 'react';
import { DateRangePosition } from 'components/general/inputs/DateRangeInput';
import Button from 'components/general/button/Button';
import LayoutDefault from 'components/layout/LayoutDefault';
import { useSearch, useSearchOptions, useSearchFilters } from 'hooks/search-hooks';
import { PRICE_FROM_DEFAULT, PRICE_TO_DEFAULT } from 'utils/helpers/search-helpers';
import DateRangeField from 'components/general/fields/DateRangeField';
import SelectField from 'components/general/fields/SelectField';
import PriceRangeField from 'components/general/fields/PriceRangeField';
import styles from 'components/public/search/SearchLayout.module.scss';

type Props = {
  product: Product;
  children: ReactNode;
};

const SearchLayout = ({ product, children }: Props) => {
  const { t } = useI18n();
  const onSearch = useSearch(product);
  const filters = useSearchFilters();
  const options = useSearchOptions();
  const [openDate, setOpenDate] = useState<DateRangePosition | null>(null);
  return (
    <LayoutDefault>
      <div className={styles.container}>
        <aside className={styles.aside}>
          <div className={styles.filters}>
            <Formik
              initialValues={{
                sort: filters.sort ?? 'insertedAt:ASC',
                from: filters.from ? new Date(filters.from as string) : null,
                to: filters.to ? new Date(filters.to as string) : null,
                licenceTypes: filters.licenceTypes || [],
                locations: filters.locations || '',
                languages: filters.languages || [],
                price: [filters.priceFrom ?? PRICE_FROM_DEFAULT, filters.priceTo ?? PRICE_TO_DEFAULT],
              }}
              onSubmit={onSearch}
              enableReinitialize
            >
              {() => (
                <Form className={styles.form}>
                  <SelectField name="sort" label={t('public.search.sort.title')} options={options.sortBy} />
                  <DateRangeField
                    startName="from"
                    endName="to"
                    startLabel={t('public.search.filters.check-in')}
                    endLabel={t('public.search.filters.check-out')}
                    disablePast
                    open={openDate}
                    onOpenChange={setOpenDate}
                  />
                  {options?.locations?.length > 0 && (
                    <SelectField name="locations" label={t('public.search.filters.location')} options={options.locations} />
                  )}
                  {options?.licenceTypes?.length > 0 && (
                    <SelectField
                      multiple
                      name="licenceTypes"
                      label={t('public.search.filters.licence-type')}
                      options={options.licenceTypes}
                    />
                  )}
                  {options?.languages?.length > 0 && (
                    <SelectField multiple name="languages" label={t('public.search.filters.languages')} options={options.languages} />
                  )}
                  <PriceRangeField name="price" labelMin={t('SearchLayout.priceFrom')} labelMax={t('SearchLayout.priceTo')} />
                  <Button type="submit" color="primary" variant="contained" className={styles.update}>
                    {t('search.filters.submit')}
                  </Button>
                </Form>
              )}
            </Formik>
          </div>
        </aside>
        {children}
      </div>
    </LayoutDefault>
  );
};

export default SearchLayout;

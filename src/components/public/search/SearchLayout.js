import PropTypes from 'prop-types';
import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import Button from 'components/general/button/Button';
import LayoutDefault from 'components/layout/LayoutDefault';
import { DateRangeField, SelectField, PriceRangeField } from 'components/general/fields';
import { useSearch, useSearchOptions, useSearchFilters } from 'hooks/search-hooks';
import styles from 'components/public/search/SearchLayout.module.scss';

const PRICE_FROM_DEFAULT = 0;
const PRICE_TO_DEFAULT = 1000;

const SearchLayout = ({ product, children }) => {
  const { t } = useI18n();
  const onSearch = useSearch(product, { priceFromDefault: PRICE_FROM_DEFAULT, priceToDefault: PRICE_TO_DEFAULT });
  const filters = useSearchFilters();
  const options = useSearchOptions();
  const [isDateOpen, setIsDateOpen] = useState(false);
  return (
    <LayoutDefault>
      <div className={styles.container}>
        <aside className={styles.aside}>
          <div className={styles.filters}>
            <Formik
              initialValues={{
                from: filters.from ? new Date(filters.from) : null,
                to: filters.to ? new Date(filters.to) : null,
                licenceTypes: filters.licenceTypes || [],
                locations: filters.locations || '',
                languages: filters.languages || [],
                price: [filters.priceFrom ?? PRICE_FROM_DEFAULT, filters.priceTo ?? PRICE_TO_DEFAULT]
              }}
              onSubmit={onSearch}
              enableReinitialize
            >
              {() => (
                <Form className={styles.form}>
                  <DateRangeField
                    startName="from"
                    endName="to"
                    startLabel={t('public.search.filters.check-in')}
                    endLabel={t('public.search.filters.check-out')}
                    disablePast
                    open={isDateOpen}
                    onOpen={() => setIsDateOpen(true)}
                    onClose={() => setIsDateOpen(false)}
                  />
                  {options?.locations?.length > 0 && (
                    <SelectField name="locations" label={t('public.search.filters.location')} options={options.locations} />
                  )}
                  {options?.licenceTypes?.length > 0 && (
                    <SelectField multiple name="licenceTypes" label={t('public.search.filters.licence-type')} options={options.licenceTypes} />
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

SearchLayout.propTypes = {
  product: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default SearchLayout;

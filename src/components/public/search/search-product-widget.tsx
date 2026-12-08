import useI18n from 'i18n/use-i18n';
import { isBefore } from 'utils/date';
import Product from 'utils/vars/product';
import { Form, Formik } from 'formik';
import type { SearchOptions } from 'utils/types/search';
import type Option from 'utils/types/option';
import { useRef, useState } from 'react';
import { Autocomplete, TextField } from '@mui/material';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import BorderSpacer from 'components/general/border-spacer';
import { useSearch, useSearchFilters } from 'hooks/search-hooks';
import HomeDateRangeField from 'components/general/fields/home-date-range-field';
import { DateRange, DateRangePosition } from 'components/general/inputs/date-range-input';
import styles from 'components/public/search/search-product-widget.module.scss';

type Props = {
  product: Product;
  options: SearchOptions;
};

type WidgetValues = { from: Date | null; to: Date | null; locations: Option | null; licenceTypes: Option | null };

const SearchProductWidget = ({ product, options }: Props) => {
  const { t } = useI18n();
  const filters = useSearchFilters();
  const onSearch = useSearch(product);

  const locationRef = useRef<HTMLInputElement>(null);
  const licenceRef = useRef<HTMLInputElement>(null);
  const [openDate, setOpenDate] = useState<DateRangePosition | null>(null);
  const [locationValue, setLocationValue] = useState('');
  const [licenceValue, setLicenceValue] = useState('');

  const onSubmit = (values: WidgetValues) => {
    if (!values.from && !values.to) {
      setOpenDate('start');
      return;
    }
    if (!values.locations) {
      locationRef.current?.focus();
      return;
    }
    onSearch({
      ...values,
      locations: values.locations?.value,
      licenceTypes: values.licenceTypes?.value,
    });
  };

  function onDatesChange([from, to]: DateRange) {
    if (!from || !to || isBefore(to, from)) return;
    const next = !locationValue ? locationRef : !licenceValue ? licenceRef : null;
    // the closing picker puts focus back on its field in a timeout, so move focus after it
    setTimeout(() => next?.current?.focus(), 50);
  }

  return (
    <Formik<WidgetValues>
      initialValues={{
        from: filters.from ? new Date(filters.from as string) : null,
        to: filters.to ? new Date(filters.to as string) : null,
        locations: null,
        licenceTypes: null,
      }}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ values, setFieldValue }) => (
        <Form>
          <div className={styles.container}>
            <HomeDateRangeField
              open={openDate}
              onOpenChange={setOpenDate}
              startName="from"
              endName="to"
              startLabel={t('public.search.filters.check-in')}
              endLabel={t('public.search.filters.check-out')}
              onChange={onDatesChange}
              disablePast
            />
            <Autocomplete
              value={values.locations}
              options={options.locations}
              onChange={(_, value) => {
                setLocationValue(value ? value.label : '');
                setFieldValue('locations', value);
                if (value && values.from && values.to && !licenceValue) licenceRef.current?.focus();
              }}
              openOnFocus
              isOptionEqualToValue={(option, val) => option.value === val.value}
              inputValue={locationValue}
              className={styles.autocomplete}
              renderInput={params => (
                <>
                  <BorderSpacer hideOnMobile />
                  <TextField
                    {...params}
                    inputRef={locationRef}
                    name="locations"
                    label={t('public.search.filters.location')}
                    variant="outlined"
                    className={styles.autocompleteInput}
                    onChange={({ target }) => setLocationValue(target.value)}
                    InputLabelProps={{
                      shrink: false,
                    }}
                  />
                </>
              )}
            />
            <Autocomplete
              value={values.licenceTypes}
              options={options.licenceTypes}
              onChange={(_, value) => {
                setLicenceValue(value ? value.label : '');
                setFieldValue('licenceTypes', value);
              }}
              openOnFocus
              isOptionEqualToValue={(option, val) => option.value === val.value}
              inputValue={licenceValue}
              className={styles.autocomplete}
              renderInput={params => (
                <>
                  <BorderSpacer hideOnMobile />
                  <TextField
                    {...params}
                    inputRef={licenceRef}
                    name="licenseType"
                    label={t('public.search.filters.licence-type')}
                    variant="outlined"
                    className={styles.autocompleteInput}
                    onChange={({ target }) => setLicenceValue(target.value)}
                    InputLabelProps={{
                      shrink: false,
                    }}
                  />
                </>
              )}
            />
            <Button type="submit" size="large" variant="contained" color="primary" className={styles.submit}>
              <SearchIcon />
              {t('mini.search.widget.submit')}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default SearchProductWidget;

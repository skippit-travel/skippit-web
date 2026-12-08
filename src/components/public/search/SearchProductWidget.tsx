import useI18n from 'i18n/useI18n';
import { isBefore } from 'utils/date';
import Product from 'utils/vars/Product';
import { Field, Form, Formik } from 'formik';
import { SearchOptions } from 'utils/types/search';
import { useRef, useState } from 'react';
import { Autocomplete, TextField } from '@mui/material';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import BorderSpacer from 'components/general/BorderSpacer';
import { useSearch, useSearchFilters } from 'hooks/search-hooks';
import HomeDateRangeField from 'components/general/fields/HomeDateRangeField';
import { DateRange, DateRangePosition } from 'components/general/inputs/DateRangeInput';
import styles from 'components/public/search/SearchProductWidget.module.scss';

type Props = {
  product: Product;
  options: SearchOptions;
};

const SearchProductWidget = ({ product, options }: Props) => {
  const { t } = useI18n();
  const filters = useSearchFilters();
  const onSearch = useSearch(product);

  const formikRef = useRef(null);
  const locationRef = useRef<HTMLInputElement>(null);
  const licenceRef = useRef<HTMLInputElement>(null);
  const [openDate, setOpenDate] = useState<DateRangePosition | null>(null);
  const [locationValue, setLocationValue] = useState('');
  const [licenceValue, setLicenceValue] = useState('');

  const onSubmit = (values: any) => {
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
    <Formik
      innerRef={formikRef}
      initialValues={{
        from: filters.from ? new Date(filters.from as string) : null,
        to: filters.to ? new Date(filters.to as string) : null,
        locations: filters.locations || null,
        licenceTypes: filters.licenceTypes || null,
      }}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {() => (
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
            <Field name="locations">
              {({ field, form }: { field: any; form: any }) => (
                <Autocomplete
                  value={field.value}
                  options={options.locations ?? []}
                  onChange={(_, value) => {
                    setLocationValue(value ? value.label : '');
                    form.setFieldValue(field.name, value);
                    if (value && form.values.from && form.values.to && !licenceValue) licenceRef.current?.focus();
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
              )}
            </Field>
            <Field name="licenceTypes">
              {({ field, form }: { field: any; form: any }) => (
                <Autocomplete
                  value={field.value}
                  options={options.licenceTypes ?? []}
                  onChange={(_, value) => {
                    setLicenceValue(value ? value.label : '');
                    form.setFieldValue(field.name, value);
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
              )}
            </Field>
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

import useI18n from 'i18n/useI18n';
import { isBefore } from 'utils/date';
import Product from 'utils/vars/Product';
import { Field, Form, Formik } from 'formik';
import { useRef, useState, useEffect } from 'react';
import { Autocomplete, TextField } from '@mui/material';
import { SearchButton } from 'components/general/button';
import BorderSpacer from 'components/general/BorderSpacer';
import HomeDateRangeField from 'components/general/fields/HomeDateRangeField';
import { useSearch, useSearchFilters, useSearchOptions } from 'hooks/search-hooks';
import OnErrorFocusToTheMessage from 'components/public/search/OnErrorFocusToTheMessage';
import styles from 'components/public/search/SearchSkipperWidget.module.scss';

const SearchSkipperWidget = () => {
  const { t } = useI18n();
  const options = useSearchOptions();
  const filters = useSearchFilters();
  const onSearch = useSearch(Product.SKIPPER);

  const formikRef = useRef(null);
  const locationRef = useRef(null);
  const licenceRef = useRef(null);
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [dates, setDates] = useState({ from: null, to: null });
  const [locationValue, setLocationValue] = useState('');
  const [licenceValue, setLicenceValue] = useState('');

  const onSubmit = values => {
    if (!values.from && !values.to) {
      setIsDateOpen(true);
      return;
    }
    if (!values.locations) {
      locationRef.current.focus();
      return;
    }
    onSearch({
      ...values,
      locations: values.locations?.value,
      licenceTypes: values.licenceTypes?.value,
    });
  };

  useEffect(() => {
    if (dates.from && dates.to && !locationValue) {
      if (isBefore(dates.from, dates.to)) {
        locationRef.current.focus();
      }
    } else if (dates.from && dates.to && locationValue && !licenceValue) {
      licenceRef.current.focus();
    }
  }, [dates, locationValue, licenceValue]);

  return (
    <Formik
      innerRef={formikRef}
      initialValues={{
        from: filters.from ? new Date(filters.from) : null,
        to: filters.to ? new Date(filters.to) : null,
        locations: filters.locations || null,
        licenceTypes: filters.licenceTypes || null,
      }}
      onSubmit={onSubmit}
      enableReinitialize
      // validate={validate}
    >
      {() => (
        <Form>
          <div className={styles.container}>
            <HomeDateRangeField
              open={isDateOpen}
              startName="from"
              endName="to"
              startLabel={t('public.search.filters.check-in')}
              endLabel={t('public.search.filters.check-out')}
              onOpen={() => setIsDateOpen(true)}
              onClose={() => setIsDateOpen(false)}
              setValues={setDates}
              variant="outlined"
              disablePast
            />
            {options.locations?.length > 0 && (
              <Field name="locations">
                {({ field, form }) => (
                  <Autocomplete
                    value={field.value}
                    options={options.locations}
                    onChange={(_, value) => {
                      setLocationValue(value ? value.label : '');
                      form.setFieldValue(field.name, value);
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
            )}
            {options.licenceTypes?.length > 0 && (
              <Field name="licenceTypes">
                {({ field, form }) => (
                  <Autocomplete
                    value={field.value}
                    options={options.licenceTypes}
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
            )}
            <SearchButton type="submit" size="large" className={styles.submit}>
              {t('mini.search.widget.submit')}
            </SearchButton>
          </div>
          <OnErrorFocusToTheMessage />
        </Form>
      )}
    </Formik>
  );
};

export default SearchSkipperWidget;

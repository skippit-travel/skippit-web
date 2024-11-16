import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { isBefore } from 'utils/date';
import { Formik, Form, Field } from 'formik';
import { useRef, useState, useEffect } from 'react';
import { Autocomplete, TextField } from '@mui/material';
import { SearchButton } from 'components/general/button';
import BorderSpacer from 'components/general/BorderSpacer';
import Typography from 'components/general/typography/Typography';
import HomeDateRangeField from 'components/general/fields/HomeDateRangeField';
import OnErrorFocusToTheMessage from 'components/public/search/OnErrorFocusToTheMessage';
import styles from 'components/public/search/MiniSearchAccounts.module.scss';

const MiniSearchAccounts = ({ locations, licenceTypes, filters, onSearch, className }) => {
  const { t } = useI18n();
  const [tab, setTab] = useState(0);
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
    <section className={`${styles.wrapper} ${className ?? ''}`}>
      <div className={styles.copyWrapper}>
        <Typography color="inherit" align="center" variant="h2" component="h2" sx={{ fontWeight: 'bold' }}>
          Find your skipper
        </Typography>
        <Typography color="inherit" align="center" variant="subtitle1" component="p">
          Through our list of skippers find the professional you need for your travels.
        </Typography>
      </div>
      <div className={styles.searchWrapper}>
        <Tabs value={tab} onChange={(e, selected) => setTab(selected)} variant="standard" className={styles.tabs}>
          <Tab value={0} label="Skippers" className={styles.tab}></Tab>
          <Tab value={1} label="Yachts" className={styles.tab}></Tab>
          <Tab value={2} label="Planner" className={styles.tab}></Tab>
        </Tabs>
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
              <div className={styles.content}>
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
                {locations?.length > 0 && (
                  <Field name="locations">
                    {({ field, form }) => (
                      <Autocomplete
                        value={field.value}
                        options={locations}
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
                {licenceTypes?.length > 0 && (
                  <Field name="licenceTypes">
                    {({ field, form }) => (
                      <Autocomplete
                        value={field.value}
                        options={licenceTypes}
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
      </div>
    </section>
  );
};

MiniSearchAccounts.propTypes = {
  locations: PropTypes.array.isRequired,
  licenceTypes: PropTypes.array.isRequired,
  filters: PropTypes.object.isRequired,
  onSearch: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default MiniSearchAccounts;

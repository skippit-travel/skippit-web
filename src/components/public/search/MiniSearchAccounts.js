import PropTypes from 'prop-types';
import { useRef, useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { isBefore } from 'utils/date';
import { Formik, Form, Field } from 'formik';
import { Autocomplete, TextField } from '@mui/material';
import { SearchButton } from 'components/general/button';
import BorderSpacer from 'components/general/BorderSpacer';
import Typography from 'components/general/typography/Typography';
import HomeDateRangeField from 'components/general/fields/HomeDateRangeField';
import OnErrorFocusToTheMessage from 'components/public/search/OnErrorFocusToTheMessage';
import styled from 'styled-components';

const SectionSC = styled.section`
  width: 100%;
  min-height: 70vh;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  object-fit: cover;
  background-image: url("/img/home-480.webp");
  background-position: center center;
  background-repeat: no-repeat;
  background-size: cover;
  ${({ theme }) => theme.media.tablet`
    background-image: url("/img/home-960.webp");
  `}
  ${({ theme }) => theme.media.desktopLarge`
    background-image: url("/img/home-1920.webp");
  `}
  ${({ theme }) => theme.media.desktopXLarge`
    background-image: url("/img/home-2560.webp");
  `}
`;

const MiniSearchSC = styled.div`
  display: grid;
  grid-gap: 1em;
  justify-items: stretch;
  overflow: hidden;
  max-width: 850px;
  background-color: rgba(255,255,255,0.25);
  padding: 1em;
  border-radius: 8px;

  ${({ theme }) => theme.media.desktop`
    padding: 0;
    border-radius: 32px;
    grid-template-columns: 3fr 2fr 2fr 2fr;
    grid-gap: 0;
    background-color: #fff;
    box-shadow: 0px 16px 32px rgb(0 0 0 / 15%), 0px 3px 8px rgb(0 0 0 / 10%);
  `}
`;

const FormWrapperSC = styled.div`
  border-radius: 8px;
  display: flex;
  justify-content: center;
`;

const CopyContainer = styled.div`
  width: 100%;
  margin-bottom: 4em;
  padding: 0 1em;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  ${({ theme }) => theme.media.tablet`
    margin-top: -5rem;
  `}
`;

const AutoCompleteSC = styled(Autocomplete)`
  display: flex;
`;

const TextFieldAutoComplete = styled(TextField)`
  .MuiOutlinedInput-root {
    background-color: #fff;
  }

  ${({ theme }) => theme.media.desktop`
    .MuiOutlinedInput-notchedOutline {
      border: 0;
    }

    .MuiFormLabel-filled {
      display: none;
    }
  `}
`;

const MiniSearchButtonSC = styled(SearchButton)`
  && {
    ${({ theme }) => theme.media.desktop`
    border-radius: 32px;
  `}
  }
`;

const MiniSearchAccounts = ({ locations, licenceTypes, filters, onSearch, className }) => {
  const { t } = useI18n();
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
      licenceTypes: values.licenceTypes?.value
    });
  };

  useEffect(() => {
    if (dates.from && dates.to && !locationValue) {
      if (isBefore(dates.from, dates.to)) {
        locationRef.current.focus();
      }
    }
    else if (dates.from && dates.to && locationValue && !licenceValue) {
      licenceRef.current.focus();
    }
  }, [dates, locationValue, licenceValue]);

  return (
    <SectionSC className={className}>
      <CopyContainer>
        <Typography color="inherit" align="center" variant="h2" component="h2" sx={{ fontWeight: 'bold' }}>
          Find your skipper
        </Typography>
        <Typography color="inherit" align="center" variant="subtitle1" component="p">
          Through our list of skippers find the professional you need for your travels.
        </Typography>
      </CopyContainer>
      <FormWrapperSC>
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
          {
          () => (
            <Form>
              <MiniSearchSC>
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
                {
                  locations?.length > 0 && (
                    <Field name="locations">
                      {
                        ({ field, form }) => (
                          <AutoCompleteSC
                            value={field.value}
                            options={locations}
                            onChange={(_, value) => {
                              setLocationValue(value ? value.label : '');
                              form.setFieldValue(field.name, value);
                            }}
                            openOnFocus
                            isOptionEqualToValue={(option, val) => option.value === val.value}
                            inputValue={locationValue}
                            renderInput={(params) => (
                              <>
                                <BorderSpacer hideOnMobile />
                                <TextFieldAutoComplete
                                  {...params}
                                  inputRef={locationRef}
                                  name="locations"
                                  label={t('public.search.filters.location')}
                                  variant="outlined"
                                  onChange={({ target }) => setLocationValue(target.value)}
                                  InputLabelProps={{
                                    shrink: false,
                                  }}
                                />
                              </>
                            )}
                          />
                        )
                      }
                    </Field>
                  )
                }
                {
                  licenceTypes?.length > 0 && (
                    <Field name="licenceTypes">
                      {
                        ({ field, form }) => (
                          <AutoCompleteSC
                            value={field.value}
                            options={licenceTypes}
                            onChange={(_, value) => {
                              setLicenceValue(value ? value.label : '');
                              form.setFieldValue(field.name, value);
                            }}
                            openOnFocus
                            isOptionEqualToValue={(option, val) => option.value === val.value}
                            inputValue={licenceValue}
                            renderInput={(params) => (
                              <>
                                <BorderSpacer hideOnMobile />
                                <TextFieldAutoComplete
                                  {...params}
                                  inputRef={licenceRef}
                                  name="licenseType"
                                  label={t('public.search.filters.licence-type')}
                                  variant="outlined"
                                  onChange={({ target }) => setLicenceValue(target.value)}
                                  InputLabelProps={{
                                    shrink: false,
                                  }}
                                />
                              </>
                            )}
                          />
                        )
                      }
                    </Field>
                  )
                }
                <MiniSearchButtonSC type="submit" size="large">
                  {t('mini.search.widget.submit')}
                </MiniSearchButtonSC>
              </MiniSearchSC>
              <OnErrorFocusToTheMessage />
            </Form>
          )
        }
        </Formik>
      </FormWrapperSC>
    </SectionSC>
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

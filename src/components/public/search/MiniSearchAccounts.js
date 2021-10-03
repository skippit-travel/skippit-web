import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import { SearchButton } from 'components/general/button';
import HomeDateRangeField from 'components/general/fields/HomeDateRangeField';
import { Autocomplete } from '@mui/material';
import TextField from 'components/general/fields/TextField';
import Typography from 'components/general/typography/Typography';
import Backing from 'components/layout/Backing/Backing';
import OnErrorFocusToTheMessage from 'components/public/search/OnErrorFocusToTheMessage';
import BorderSpacer from 'components/general/BorderSpacer';
import styled from 'styled-components';

const SectionSC = styled.section`
  min-height: 90vh;
  width: 100%;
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

  ${({ theme }) => theme.breakpoints.desktop`
    padding: 0;
    border-radius: 32px;
    grid-template-columns: 3fr 2fr 2fr 2fr;
    grid-gap: 0;
    background-color: #fff;
    box-shadow: 0px 16px 32px rgb(0 0 0 / 15%), 0px 3px 8px rgb(0 0 0 / 10%);
  `}
`;

const MiniSearchButtonSC = styled(SearchButton)`
  && {
    ${({ theme }) => theme.breakpoints.desktop`
    border-radius: 32px;
  `}
  }
`;

const FormWrapperSC = styled.div`
  border-radius: 8px;
  display: flex;
  justify-content: center;
`;

const CopyContainer = styled.div`
  width: 100%;
  margin: 3em 0 4em;
  padding: 0 1em;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
`;

const AutoCompleteSC = styled(Autocomplete)`
  display: flex;
`;

const TextFieldAutoComplete = styled(TextField)`
  .MuiOutlinedInput-root {
    background-color: #fff;
  }

  ${({ theme }) => theme.breakpoints.desktop`
    .MuiOutlinedInput-notchedOutline {
      border: 0;
    }

    .MuiFormLabel-filled {
      display: none;
    }
  `}
`;

const MiniSearchAccounts = ({ locations, licenceTypes, filters, onSearch, t }) => {
  const validate = (values) => {
    const errors = {};
    if (!values.from) errors.from = 'Select start date';
    if (!values.to) errors.to = 'Select end date';
    if (!values.location) errors.location = 'Select location';
    return errors;
  };

  const [isDateOpen, setDateOpen] = useState(false);
  const [locationValue, setLocationValue] = useState('');
  const [licenseValue, setLicenseValue] = useState('');

  return (
    <SectionSC>
      <Backing image />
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
          initialValues={{
            from: filters.from ? new Date(filters.from) : null,
            to: filters.to ? new Date(filters.to) : null,
            location: filters.location || null,
            licenceType: filters.licenceType || '',
          }}
          onSubmit={values => onSearch({ ...values, location: values.location.value })}
          enableReinitialize
          validate={validate}
        >
          {
          () => (
            <Form>
              <MiniSearchSC>
                <HomeDateRangeField
                  startName="from"
                  endName="to"
                  startLabel={t('public.search.filters.check-in')}
                  endLabel={t('public.search.filters.check-out')}
                  disablePast
                  open={isDateOpen}
                  onOpen={() => setDateOpen(true)}
                  onClose={() => setDateOpen(false)}
                />
                {
                  locations?.length > 0 && (
                    <Field name="location">
                      {
                        ({ field, form }) => (
                          <AutoCompleteSC
                            value={field.value}
                            options={locations}
                            getOptionLabel={option => option.label}
                            getOptionSelected={(option, val) => option.value === val.value}
                            onChange={(_, value) => {
                              const val = value ? value.label : '';
                              setLocationValue(val);
                              form.setFieldValue(field.name, value);
                            }}
                            openOnFocus
                            inputValue={locationValue}
                            renderInput={(params) => (
                              <>
                                <BorderSpacer />
                                <TextFieldAutoComplete
                                  {...params}
                                  name="location"
                                  label={t('public.search.filters.location')}
                                  variant="outlined"
                                  onChange={({ target }) => setLocationValue(target.value)}
                                  InputLabelProps={{
                                    shrink: false,
                                  }}
                                  form={{}}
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
                    <Field name="licenseType">
                      {
                        ({ field, form }) => (
                          <AutoCompleteSC
                            // value={field.value}
                            options={licenceTypes}
                            getOptionLabel={option => option.label}
                            getOptionSelected={(option, val) => option.value === val.value}
                            onChange={(_, value) => {
                              const val = value ? value.label : '';
                              setLicenseValue(val);
                              form.setFieldValue(field.name, value);
                            }}
                            openOnFocus
                            inputValue={licenseValue}
                            renderInput={(params) => (
                              <>
                                <BorderSpacer />
                                <TextFieldAutoComplete
                                  {...params}
                                  name="licenseType"
                                  label={t('public.search.filters.licence-type')}
                                  variant="outlined"
                                  onChange={({ target }) => setLicenseValue(target.value)}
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
  t: PropTypes.func.isRequired,
};

export default MiniSearchAccounts;

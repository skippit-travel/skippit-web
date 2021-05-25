import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import { SearchButton } from 'components/general/button';
import { SelectField, DateRangeField } from 'components/general/fields';
import { Autocomplete } from '@material-ui/core';
import TextField from 'components/general/fields/TextField';
import Typography from 'components/general/typography/Typography';
import Backing from 'components/layout/Backing/Backing';
import OnErrorFocusToTheMessage from 'components/public/search/OnErrorFocusToTheMessage';
import styled from 'styled-components';

const SectionSC = styled.section`
  display: flex;
  min-height: calc(100vh - (50px + 2em)); // 50 is header and 2em the top padding TODO: set these as vars
  flex-wrap: wrap;
  align-content: center;
  justify-content: center;
`;

const MiniSearchSC = styled.div`
  display: grid;
  grid-gap: 0;
  justify-items: stretch;
  border-radius: 32px;
  background-color: #fff;
  overflow: hidden;


  @media (min-width: 64em) {
    display:grid;
    grid-template-columns: 3fr 2fr 2fr 3fr;
    grid-gap: 0;
  }
`;

const MiniSearchButtonSC = styled(SearchButton)`
  height:56px;
`;

const FormWrapperSC = styled.div`
  border-radius: 8px;
`;

const MiniSearchAccounts = ({ locations, licenceTypes, filters, onSearch, t }) => {
  const validate = (values) => {
    const errors = {};
    if (!values.from) errors.from = 'Select start date';
    if (!values.to) errors.to = 'Select end date';
    if (!values.location) errors.location = 'Select location';
    console.log('values eisai', values);
    return errors;
  };

  const [isDateOpen, setDateOpen] = useState(false);

  return (
    <SectionSC>
      <Backing image />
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
                {
                  locations?.length > 0 && (
                    <Field name="location">
                      {
                        ({ field, form }) => (
                          <Autocomplete
                            value={field.value}
                            options={locations}
                            getOptionLabel={option => option.label}
                            openOnFocus
                            getOptionSelected={(option, val) => option.value === val.value}
                            onChange={(event, value, reason) => form.setFieldValue('location', value)}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                name="location"
                                label={t('public.search.filters.location')}
                                variant="outlined"
                                noborder="true"
                                InputLabelProps={{
                                  shrink: false,
                                }}
                              />
                            )}
                          />
                        )
                      }
                    </Field>
                  )
                }
                {
                  licenceTypes?.length > 0 && (
                    <SelectField
                      name="licenceType"
                      label={t('public.search.filters.licence-type')}
                      options={licenceTypes}
                    />
                  )
                }
                <MiniSearchButtonSC type="submit">
                  {t('mini.search.widget.submit')}
                </MiniSearchButtonSC>
              </MiniSearchSC>
              <OnErrorFocusToTheMessage />
            </Form>
          )
        }
        </Formik>
      </FormWrapperSC>
      <Typography color="inherit" align="left" variant="h4" component="h2" marked="left">
        Book your professional skipper
      </Typography>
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

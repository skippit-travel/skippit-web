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
  min-height: 90vh;
  width: 100%;
`;

const MiniSearchSC = styled.div`
  display: grid;
  grid-gap: 0;
  justify-items: stretch;
  border-radius: 32px;
  background-color: #fff;
  overflow: hidden;
  box-shadow: 0px 16px 32px rgb(0 0 0 / 15%), 0px 3px 8px rgb(0 0 0 / 10%);
  max-width: 850px;

  ${({ theme }) => theme.breakpoints.desktop`
    display:grid;
    grid-template-columns: 3fr 2fr 2fr 2fr;
    grid-gap: 0;
  `}
`;

const MiniSearchButtonSC = styled(SearchButton)`
  height:56px;
`;

const FormWrapperSC = styled.div`
  border-radius: 8px;
  display: flex;
  justify-content: center;
`;

const CopyContainer = styled.div`
  width: 50%;
  margin-top: 8em;
  display: flex;
  flex-wrap: wrap;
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
                            onChange={(event, value) => form.setFieldValue('location', value)}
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
                    <Field name="licenseType">
                      {
                        ({ field, form }) => (
                          <Autocomplete
                            value={field.value}
                            options={licenceTypes}
                            getOptionLabel={option => option.label}
                            openOnFocus
                            getOptionSelected={(option, val) => option.value === val.value}
                            onChange={(event, value) => form.setFieldValue('licenseType', value)}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                name="licenseType"
                                label={t('public.search.filters.licence-type')}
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
      <CopyContainer>
        <Typography color="inherit" align="left" variant="h4" component="h2">
          Book your professional skipper
        </Typography>
        <Typography color="inherit" align="left" variant="subtitle1" component="p">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officia laboriosam doloremque molestiae esse cupiditate repellat?
        </Typography>
      </CopyContainer>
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

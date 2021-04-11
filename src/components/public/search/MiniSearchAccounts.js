import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import { SearchButton } from 'components/general/button';
import { SelectField, DateRangeField } from 'components/general/fields';
import Typography from 'components/general/typography/Typography';
import VideoBackground from 'components/layout/videoBackground/videoBackground';
import styled from 'styled-components';

const SectionSC = styled.section`
  display: flex;
  min-height: calc(100vh - (50px + 2em)); // 50 is header and 2em the top padding TODO: set these as vars
  flex-wrap: wrap;
  align-content: center;
  justify-content: center;
  padding: 2em;
`;

const MiniSearchSC = styled.div`
  margin: 2rem 0;
  display: grid;
  grid-gap: 10px;
  justify-items: stretch;
  @media (min-width: 64em) {
    display:grid;
    grid-template-columns: 3fr 2fr 2fr 3fr;
    grid-gap: 10px;
  }
`;

const MiniSearchButtonSC = styled(SearchButton)`
  height:56px;
`;

const FormWrapperSC = styled.div`
  padding: 1em;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
`;

function validate(values) {
  const errors = {};
  if (!values.from) errors.from = 'Select start date';
  if (!values.to) errors.to = 'Select end date';
  if (!values.location) errors.location = 'Select location';
  return errors;
}

const MiniSearchAccounts = ({ locations, licenceTypes, filters, onSearch, t }) => {
  const [isDateOpen, setDateOpen] = useState(false);
  return (
    <SectionSC>
      <VideoBackground />
      <FormWrapperSC>
        <Typography color="inherit" align="left" variant="h4" component="h2" marked="left">
          Book your professional skipper
        </Typography>
        <Formik
          initialValues={{
            from: filters.from ? new Date(filters.from) : null,
            to: filters.to ? new Date(filters.to) : null,
            location: filters.location || '',
            licenceType: filters.licenceType || '',
          }}
          validate={validate}
          onSubmit={onSearch}
          enableReinitialize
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
                    <SelectField
                      name="location"
                      label={t('public.search.filters.location')}
                      options={locations}
                    />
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

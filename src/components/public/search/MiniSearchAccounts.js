import PropTypes from 'prop-types';
import { useMemo, useState, useCallback } from 'react';
import format from 'date-fns/format';
import cloneDeep from 'lodash/cloneDeep';
import { useRouter } from 'next/router';
import { Formik, Form } from 'formik';
import { SearchButton } from 'components/general/button';
import { SelectField, DateRangeField } from 'components/general/fields';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const SectionSC = styled.section`
  display: flex;
  min-height: calc(100vh - (50px + 4em)); // 50 is header and 4em the padding TODO: set these as vars
  flex-wrap: wrap;
  align-content: center;
  justify-content: center;
  // ${(props) => props.theme.breakpoints.tablet`
  //   text-align: left;
  // `}
`;

const MiniSearchSC = styled.div`
  margin: 2rem 0;
  display: grid;
  grid-gap: 10px;
  justify-items: stretch;
  @media (min-width: 64em) {
    display:grid;
    grid-template-columns: 3fr 3fr 3fr;
    grid-gap: 10px;
  }
`;
const MiniSearchButtonSC = styled(SearchButton)`
  height:56px;
`;

const MiniSearchAccounts = ({ areaGroups, filters, onSearch, t }) => {
  const router = useRouter();
  const [isDateOpen, setDateOpen] = useState(false);
  const initialValues = useMemo(() => ({
    from: filters.from ? new Date(filters.from) : null,
    to: filters.to ? new Date(filters.to) : null,
    location: filters.location || '',
  }), [filters]);

  const onSubmit = useCallback(values => {
    const valuesNormalized = cloneDeep(values);
    if (valuesNormalized.from) {
      valuesNormalized.from = format(values.from, 'yyyy-MM-dd', { awareOfUnicodeTokens: true });
    }
    if (valuesNormalized.to) {
      valuesNormalized.to = format(values.to, 'yyyy-MM-dd', { awareOfUnicodeTokens: true });
    }
    onSearch(valuesNormalized);
  }, [router]);

  return (
    <SectionSC>
      <Typography color="inherit" align="center" variant="h2" marked="center">
        Welcome to Skippit
      </Typography>
      <Formik
        initialValues={initialValues}
        onSubmit={onSubmit}
        enableReinitialize
      >
        {
        () => (
          <Form>
            <MiniSearchSC>
              <DateRangeField
                startName="from"
                endName="to"
                startLabel="Check in"
                endLabel="Check out"
                disablePast
                open={isDateOpen}
                onOpen={() => setDateOpen(true)}
                onClose={() => setDateOpen(false)}
              />
              {
                areaGroups?.length > 0 && (
                  <SelectField
                    name="location"
                    label="Where"
                    options={areaGroups}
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
    </SectionSC>
  );
};

MiniSearchAccounts.propTypes = {
  areaGroups: PropTypes.array.isRequired,
  filters: PropTypes.object.isRequired,
  onSearch: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default MiniSearchAccounts;

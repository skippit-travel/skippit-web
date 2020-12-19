import { useMemo, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import cloneDeep from 'lodash/cloneDeep';
import AccountType from 'utils/vars/commons/AccountType';
import { Formik, Form } from 'formik';
import { SelectField, DatePickerField } from 'components/general/fields';
import { SearchButton } from 'components/general/button';
import styled from 'styled-components';

const DaysOptions = [
  { label: 1, value: 1 },
  { label: 2, value: 2 },
  { label: 3, value: 3 },
  { label: 4, value: 4 },
  { label: 5, value: 5 },
  { label: 6, value: 6 },
  { label: 7, value: 7 },
];

const MiniSearchSC = styled.div`
  margin: 2rem 0;
  display: grid;
  grid-gap: 10px;
  justify-items: stretch;
  @media (min-width: 64em) {
    display:grid;
    grid-template-columns: 2fr 2fr 3fr 100px;
    grid-gap: 10px;
  }
`;
const MiniSearchButtonSC = styled(SearchButton)`
  height:56px;
`;

const InitialValues = {
  date: null,
  days: '',
  types: [],
};

function validate(values) {
  const errors = {};
  if (!values.date) {
    errors.date = 'mini.search.error.date';
  }
  if (!values.days) {
    errors.days = 'mini.search.error.days';
  }
  if (!values.types || values.types.length < 1) {
    errors.types = 'mini.search.error.types';
  }
  return errors;
}

const MiniSearchAccounts = () => {
  const { t } = useI18n();
  const router = useRouter();
  const accountTypes = useMemo(() => Object.values(AccountType)
    .map(type => ({
      label: t(type),
      value: type,
    })), [t]);

  const onSubmit = useCallback(values => {
    const valuesNormalized = cloneDeep(values);
    if (valuesNormalized.date) {
      valuesNormalized.date = new Date(values.date).toISOString();
    }
    router.push({
      pathname: '/search',
      query: valuesNormalized,
    });
  }, [router]);

  return (
    <Formik
      initialValues={{ ...InitialValues, ...router.query }}
      onSubmit={onSubmit}
      validate={validate}
    >
      {
        () => (
          <Form>
            <MiniSearchSC>
              <DatePickerField
                name="date"
                label="Select the first day!"
                placeholder="date"
                autoOk
                clearable
              />
              <SelectField
                name="days"
                label="How many days?"
                options={DaysOptions}
              />
              <SelectField
                name="types"
                label="What do you want to book?"
                options={accountTypes}
                multiple
              />
              <MiniSearchButtonSC type="submit">
                Search
              </MiniSearchButtonSC>
            </MiniSearchSC>
          </Form>
        )
      }
    </Formik>
  );
};

export default MiniSearchAccounts;

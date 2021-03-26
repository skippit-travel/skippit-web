import PropTypes from 'prop-types';
import { useRef, useCallback } from 'react';
import { Formik, Form, FieldArray } from 'formik';
import Link from 'components/general/link/Link';
import Typography from 'components/general/typography/Typography';
import Button, { LinkButton } from 'components/general/button';
import AddIcon from '@material-ui/icons/Add';
import DeleteIcon from '@material-ui/icons/Delete';
import { TextField, SelectField } from 'components/general/fields';
import styled from 'styled-components';

const FormSC = styled(Form)`
  ${props => props.theme.breakpoints.desktop`
    width: 800px;
    margin: 0 auto;
  `}
`;
const TitleSC = styled(Typography)`
  margin-bottom: ${props => props.theme.space.medium};
`;
const EmailLocaleSC = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${props => props.theme.space.medium};

  .field-email {
    width: 55%;
  }

  .field-locale {
    width: 40%;
  }
`;
const ParamsSC = styled.div`
`;
const ParamsHeaderSC = styled.div`
  margin-bottom: ${props => props.theme.space.small};
  display: flex;
  justify-content: space-between;
`;
const ParamsTitleSC = styled.label`
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;
const ParamsEmptySC = styled.div`
  text-align: center;
  color: ${props => props.theme.palette.primary.light};
`;
const ParamItemSC = styled.div`
  margin-bottom: ${props => props.theme.space.small};
  display: grid;
  grid-template-columns: 1fr 3fr 30px;
  grid-gap: ${props => props.theme.space.small};
  align-items: center;
`;
const TestActionsSC = styled.div`
  display: flex;
  gap: ${props => props.theme.space.small};
  margin-top: ${props => props.theme.space.medium};
`;
const ActionLinkSC = styled(Link)`
  margin-right: auto;
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 5px 15px;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.87);
  background-color: transparent;
  transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
  &:hover {
    background-color: rgba(0, 0, 0, 0.04);
  }
`;

const validateKey = value => (value === '' ? 'Param key is mandatory' : undefined);
const validateValue = value => (value === '' ? 'Param value is mandatory' : undefined);
const validate = values => {
  const errors = {};
  if (values.email === '') {
    errors.email = 'Please enter a test email';
  }
  return errors;
};

const EmailTemplateTest = ({ title, back, locales, initialValues, onSubmit, onLocaleChange }) => {
  const context = useRef();

  const onSubmitLocal = useCallback(values => {
    onSubmit(values, { context: context.current });
  }, [onSubmit]);

  const onSaveLocal = useCallback(submitForm => () => {
    context.current = 'save';
    submitForm();
  }, []);

  const onTestLocal = useCallback(submitForm => () => {
    context.current = 'send';
    submitForm();
  }, []);

  return (
    <Formik
      initialValues={initialValues}
      validate={validate}
      onSubmit={onSubmitLocal}
      enableReinitialize
    >
      {
        ({ values, setFieldValue, submitForm }) => (
          <FormSC>
            <TitleSC as="h2">{title}</TitleSC>
            <EmailLocaleSC>
              <TextField
                name="email"
                label="Test Email"
                className="field-email"
              />
              <div className="field-locale">
                <SelectField
                  name="locale"
                  label="Locale"
                  options={locales}
                  onChange={e => {
                    setFieldValue('locale', e.target.value);
                    onLocaleChange(e.target.value);
                  }}
                />
              </div>
            </EmailLocaleSC>
            <FieldArray
              name="params"
              render={arrayHelpers => (
                <ParamsSC>
                  <ParamsHeaderSC>
                    <ParamsTitleSC>Params</ParamsTitleSC>
                    <LinkButton onClick={() => arrayHelpers.push({ key: '', value: '' })}>
                      <AddIcon />
                      Add parameter
                    </LinkButton>
                  </ParamsHeaderSC>
                  {
                    values.params.length === 0 && (
                      <ParamsEmptySC>No email params set</ParamsEmptySC>
                    )
                  }
                  {
                    values.params.map((param, index) => (
                      <ParamItemSC key={index}>
                        <TextField
                          name={`params.${index}.key`}
                          label="Key"
                          validate={validateKey}
                        />
                        <TextField
                          name={`params.${index}.value`}
                          label="Value"
                          validate={validateValue}
                        />
                        <button
                          type="button"
                          onClick={() => arrayHelpers.remove(index)}
                        >
                          <DeleteIcon />
                        </button>
                      </ParamItemSC>
                    ))
                  }
                </ParamsSC>
              )}
            />
            <TestActionsSC>
              <ActionLinkSC href={back} variant="back">Back</ActionLinkSC>
              <Button
                onClick={onTestLocal(submitForm)}
              >
                Send Test
              </Button>
              <Button
                color="primary"
                variant="contained"
                onClick={onSaveLocal(submitForm)}
              >
                Save Test
              </Button>
            </TestActionsSC>
          </FormSC>
        )
      }
    </Formik>
  );
};

EmailTemplateTest.propTypes = {
  title: PropTypes.string.isRequired,
  back: PropTypes.string.isRequired,
  locales: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  })).isRequired,
  initialValues: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onLocaleChange: PropTypes.func.isRequired,
};

export default EmailTemplateTest;

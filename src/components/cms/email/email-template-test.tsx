import { useRouter } from 'next/router';
import AddIcon from '@mui/icons-material/Add';
import { Formik, Form, FieldArray, type FormikErrors } from 'formik';
import DeleteIcon from '@mui/icons-material/Delete';
import { useRef } from 'react';
import { SelectChangeEvent } from 'components/general/inputs/select-input';
import Button from '@mui/material/Button';
import LinkButton from 'components/general/button/link-button';
import Typography from '@mui/material/Typography';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import type { EmailTemplateTestDef } from 'utils/shapes/cms/email-shapes';
import styles from 'components/cms/email/email-template-test.module.scss';

const validateKey = (value: string) => (value === '' ? 'Param key is mandatory' : undefined);
const validateValue = (value: string) => (value === '' ? 'Param value is mandatory' : undefined);
const validate = (values: EmailTemplateTestDef) => {
  const errors: FormikErrors<EmailTemplateTestDef> = {};
  if (values.email === '') {
    errors.email = 'Please enter a test email';
  }
  return errors;
};

type Props = {
  title: string;
  locales: Array<{
    label: string;
    value: string;
  }>;
  initialValues: EmailTemplateTestDef;
  onSubmit: (values: EmailTemplateTestDef, options: { context: string }) => void;
  onLocaleChange: (locale: string,) => void;
};

const EmailTemplateTest = ({ title, locales, initialValues, onSubmit, onLocaleChange }: Props) => {
  const context = useRef('');
  const router = useRouter();

  const onSubmitLocal = (values: EmailTemplateTestDef) => {
    onSubmit(values, { context: context.current });
  };

  const onSaveLocal = (submitForm: () => void) => () => {
    context.current = 'save';
    submitForm();
  };

  const onTestLocal = (submitForm: () => void) => () => {
    context.current = 'send';
    submitForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validate={validate}
      onSubmit={onSubmitLocal}
      enableReinitialize
    >
      {
        ({ values, setFieldValue, submitForm }) => (
          <Form className={styles.form}>
            <Typography variant="h2" className={styles.title}>{title}</Typography>
            <div className={styles.emailLocale}>
              <TextField
                name="email"
                label="Test Email"
                className={styles.fieldEmail}
              />
              <div className={styles.fieldLocale}>
                <SelectField
                  name="locale"
                  label="Locale"
                  options={locales}
                  onChange={(e: SelectChangeEvent) => {
                    setFieldValue('locale', e.target.value);
                    onLocaleChange(String(e.target.value));
                  }}
                />
              </div>
            </div>
            <FieldArray
              name="params"
              render={arrayHelpers => (
                <div>
                  <div className={styles.paramsHeader}>
                    <label className={styles.paramsTitle}>Params</label>
                    <LinkButton onClick={() => arrayHelpers.push({ key: '', value: '' })}>
                      <AddIcon />
                      Add parameter
                    </LinkButton>
                  </div>
                  {
                    values.params.length === 0 && (
                      <div className={styles.paramsEmpty}>No email params set</div>
                    )
                  }
                  {
                    values.params.map((param, index) => (
                      <div key={index} className={styles.paramItem}>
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
                      </div>
                    ))
                  }
                </div>
              )}
            />
            <div className={styles.testActions}>
              <div className={styles.testActionsLeft}>
                <Button variant="outlined" onClick={() => router.back()}>
                  Back
                </Button>
              </div>
              <div>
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
              </div>
            </div>
          </Form>
        )
      }
    </Formik>
  );
};

export default EmailTemplateTest;

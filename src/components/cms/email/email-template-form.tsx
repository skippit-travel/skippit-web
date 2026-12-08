import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { Formik, Form, type FormikHelpers } from 'formik';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { useState } from 'react';
import Status from 'utils/vars/commons/status';
import Button from '@mui/material/Button';
import Link from 'next/link';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import Typography from '@mui/material/Typography';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import { EmailTemplateFormDef, EmptyTranslation, getEmptyTemplate } from 'utils/shapes/cms/email-shapes';
import styles from 'components/cms/email/email-template-form.module.scss';

import AceEditor from 'react-ace';
import 'ace-builds/src-noconflict/mode-html';
import 'ace-builds/src-noconflict/theme-monokai';
import 'ace-builds/src-noconflict/ext-language_tools';

type SetFieldValue = FormikHelpers<EmailTemplateFormDef>['setFieldValue'];
type TemplateErrors = { event?: string; translations?: string | Record<string, { subject: string }> };

function validate(values: EmailTemplateFormDef) {
  const errors: TemplateErrors = {};
  if (values.event === '') {
    errors.event = 'Please select an Event';
  }
  if (!values.translations.en) {
    errors.translations = 'English translation is mandatory';
  } else {
    const translations: Record<string, { subject: string }> = {};
    Object.entries(values?.translations ?? {})
      .forEach(([key, value]) => {
        if (value.subject === '') {
          translations[key] = { subject: 'Please enter Subject' };
        }
      });
    if (Object.keys(translations).length > 0) {
      errors.translations = translations;
    }
  }
  return errors;
}

type Props = {
  locales: string[],
  template: EmailTemplateFormDef,
  onSubmit: (values: EmailTemplateFormDef) => void,
};

const EmailTemplateForm = ({ locales, template, onSubmit }: Props) => {
  const router = useRouter();
  const [tab, setTab] = useState(Object.keys(template?.translations ?? {})[0] ?? 'en');
  const [addOpen, setAddOpen] = useState(false);

  const deleteLang = (values: EmailTemplateFormDef, setFieldValue: SetFieldValue) => () => {
    const isLast = Object.keys(values?.translations ?? {}).length === 1;
    if (isLast) {
      setFieldValue('translations.en', EmptyTranslation);
      setTab('en');
    } else {
      const translationsClone = structuredClone(values?.translations);
      delete translationsClone[tab];
      setFieldValue('translations', translationsClone);
      setTab(Object.keys(values?.translations).filter(key => tab !== key)[0]);
    }
  };

  const addLang = (locale: string, setFieldValue: SetFieldValue) => () => {
    setAddOpen(false);
    setFieldValue(`translations.${locale}`, EmptyTranslation);
  };

  return (
    <Formik
      initialValues={template ? { ...getEmptyTemplate(router.query.event as string), ...template } : getEmptyTemplate(router.query.event as string)}
      validate={validate}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {
        ({ values, setFieldValue }) => (
          <Form className={styles.form}>
            <Typography variant="h3" className={styles.title}>{`Email template for: ${values.event}`}</Typography>
            <div className={styles.field}>
              <SelectField
                name="status"
                label="Status"
                options={[
                  { label: Status.ACTIVE, value: Status.ACTIVE },
                  { label: Status.DISABLED, value: Status.DISABLED }
                ]}
                required
              />
            </div>
            <div className={styles.languageContainer}>
              <Tabs
                value={tab}
                onChange={(e, selected) => setTab(selected)}
              >
                {
                  Object.keys(values.translations).map(id => (
                    <Tab
                      key={id}
                      label={id}
                      value={id}
                    />
                  ))
                }
              </Tabs>
              <div className={styles.languageActions}>
                <Button
                  color="secondary"
                  variant="outlined"
                  onClick={deleteLang(values, setFieldValue)}
                  className={styles.languageButton}
                >
                  <DeleteIcon />
                  Delete language
                </Button>
                <Button
                  color="primary"
                  variant="contained"
                  onClick={() => setAddOpen(state => !state)}
                  className={styles.languageButton}
                >
                  <AddIcon />
                  Add language
                </Button>
                {
                  addOpen && (
                    <ul className={styles.addLanguageDropDown}>
                      {
                        locales
                          .filter(locale => !Object.keys(values?.translations ?? {}).includes(locale))
                          .map(locale => (
                            <li key={locale} className={styles.addLanguageItem}>
                              <button
                                onClick={addLang(locale, setFieldValue)}
                                className={styles.addLanguageItemButton}
                              >
                                {locale}
                              </button>
                            </li>
                          ))
                      }
                    </ul>
                  )
                }
              </div>
            </div>

            <div>
              <TextField
                name={`translations.${tab}.subject`}
                label="Subject"
                required
                className={`${styles.subjectField} ${styles.field}`}
              />
              <span>Body</span>
              <AceEditor
                placeholder="Email template body"
                mode="html"
                theme="monokai"
                name="email-template-body"
                onChange={value => setFieldValue(`translations.${tab}.body`, value)}
                fontSize={15}
                showGutter
                highlightActiveLine
                showPrintMargin={false}
                value={values?.translations[tab]?.body}
                width="auto"
                setOptions={{
                  enableBasicAutocompletion: true,
                  enableLiveAutocompletion: true,
                  enableSnippets: false,
                  showLineNumbers: true,
                  showGutter: false,
                  highlightActiveLine: true,
                  tabSize: 4,
                }}
              />
            </div>

            <div className={styles.actions}>
              <div className={styles.actionsLeft}>
                <Button variant="outlined" onClick={() => router.back()}>
                  Back
                </Button>
              </div>
              <div className={styles.actionsRight}>
                {
                  template?.id && (
                    <Link
                      href={`${ROUTES.CMS_EMAIL_TEMPLATES_TEST}/${template.id}`}
                      className={`${styles.actionLink} ${styles.test}`}
                    >
                      Go to Test
                    </Link>
                  )
                }
                <Button
                  type="submit"
                  color="primary"
                  variant="contained"
                >
                  Save
                </Button>
              </div>
            </div>
          </Form>
        )
      }
    </Formik>
  );
};

export default EmailTemplateForm;

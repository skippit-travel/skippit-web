import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/router';
import cloneDeep from 'lodash/cloneDeep';
import ROUTES from 'utils/vars/routes';
import { Formik, Form } from 'formik';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Link from 'components/general/link/Link';
import Button from 'components/general/button';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { TextField, SelectField } from 'components/general/fields';
import styled from 'styled-components';

// AceEditor imports
import AceEditor from 'react-ace';
import 'ace-builds/webpack-resolver';
import 'ace-builds/src-noconflict/mode-html';
import 'ace-builds/src-noconflict/theme-monokai';
import 'ace-builds/src-noconflict/ext-language_tools';
import Status from "../../../utils/vars/commons/Status";
// End AceEditor imports

const FormSC = styled(Form)`
  ${props => props.theme.breakpoints.desktop`
    width: 960px;  
    margin: 0 auto;
  `}
  .field {
    display: flex;
    gap: ${props => props.theme.space.small};
    margin-bottom: ${props => props.theme.space.small};
  }
`;
const LanguageContainerSC = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.space.small};
`;
const LanguageActionsSC = styled.div`
  display: flex;
  gap: ${props => props.theme.space.small};
  position: relative;
`;
const LanguageButtonSC = styled(Button)`
  display: flex;
  align-items: center;
`;
const AddLanguageDropDownSC = styled.ul`
  width: 100px;
  padding: ${props => props.theme.space.xxxsmall};
  position: absolute;
  top: 130%;
  right: 0;
  background: white;
  box-shadow: 0 2px 7px rgba(0, 0, 0, 0.15);
  z-index: 99;
`;
const AddLanguageItemSC = styled.li`
  padding: ${props => props.theme.space.xxxsmall} 0;
`;
const AddLanguageItemButtonSC = styled.button`
  width: 100%;
  padding: ${props => props.theme.space.xxsmall} ${props => props.theme.space.xxsmall};
  text-align: left;
  cursor: pointer;
  &:hover {
    background: #f6f9f9;
  }
`;
const SubjectFieldSC = styled(TextField)`
  width: 100%;
`;
const ActionsSC = styled.div`
  display: flex;
  gap: ${props => props.theme.space.small};
  margin-top: ${props => props.theme.space.medium};
`;
const ActionsLeftSC = styled.div`
  margin-right: auto;
  display: flex;
  gap: ${props => props.theme.space.small};
`;
const ActionsRightSC = styled.div`
  display: flex;
  gap: ${props => props.theme.space.small};
`;
const ActionLinkSC = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 5px 15px;
  border-radius: 4px;
  transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
  ${({ variant }) => variant === 'back' && `
    border: 1px solid rgba(0, 0, 0, 0.87);
    background-color: transparent;
    &:hover {
      background-color: rgba(0, 0, 0, 0.04);
    }
  `}
  ${({ variant }) => variant === 'test' && `
    margin-left: auto;
    background-color: rgba(0, 0, 0, 0.04);
    &:hover {
      background-color: rgba(0, 0, 0, 0.1);
    }
  `}
`;

const InitialTranslations = {
  subject: '',
  body: '',
};
const InitialValues = {
  event: '',
  status: Status.ACTIVE,
  translations: {
    en: InitialTranslations,
  },
};

function validate(values) {
  const errors = {};
  if (values.event === '') {
    errors.event = 'Please select an Event';
  }
  if (!values.translations.en) {
    errors.translations = 'English translation is mandatory';
  } else {
    const translations = {};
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

const EmailTemplateForm = ({ locales, events, template, onSubmit }) => {
  const router = useRouter();
  const [tab, setTab] = useState(Object.keys(template?.translations ?? {})[0] ?? 'en');
  const [addOpen, setAddOpen] = useState(false);

  const deleteLang = useCallback((values, setFieldValue) => () => {
    const isLast = Object.keys(values?.translations ?? {}).length === 1;
    if (isLast) {
      setFieldValue('translations.en', InitialTranslations);
      setTab('en');
    } else {
      const translationsClone = cloneDeep(values?.translations);
      delete translationsClone[tab];
      setFieldValue('translations', translationsClone);
      setTab(Object.keys(values?.translations).filter(key => tab !== key)[0]);
    }
  }, [tab]);

  const addLang = useCallback((locale, setFieldValue) => () => {
    setAddOpen(false);
    setFieldValue(`translations.${locale}`, InitialTranslations);
  }, []);

  return (
    <Formik
      initialValues={template ? { ...InitialValues, ...template } : InitialValues}
      validate={validate}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {
        ({ values, setFieldValue }) => (
          <FormSC>
            <div className="field">
              <SelectField
                name="event"
                label="Event"
                options={events}
                required
              />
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
            <LanguageContainerSC>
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
              <LanguageActionsSC>
                <LanguageButtonSC
                  color="secondary"
                  variant="outlined"
                  onClick={deleteLang(values, setFieldValue)}
                >
                  <DeleteIcon />
                  Delete language
                </LanguageButtonSC>
                <LanguageButtonSC
                  color="primary"
                  variant="contained"
                  onClick={() => setAddOpen(state => !state)}
                >
                  <AddIcon />
                  Add language
                </LanguageButtonSC>
                {
                  addOpen && (
                    <AddLanguageDropDownSC>
                      {
                        locales
                          .filter(locale => !Object.keys(values?.translations ?? {}).includes(locale))
                          .map(locale => (
                            <AddLanguageItemSC key={locale}>
                              <AddLanguageItemButtonSC
                                onClick={addLang(locale, setFieldValue)}
                              >
                                {locale}
                              </AddLanguageItemButtonSC>
                            </AddLanguageItemSC>
                          ))
                      }
                    </AddLanguageDropDownSC>
                  )
                }
              </LanguageActionsSC>
            </LanguageContainerSC>

            <div>
              <SubjectFieldSC
                name={`translations.${tab}.subject`}
                label="Subject"
                required
                className="field"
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

            <ActionsSC>
              <ActionsLeftSC>
                <Button variant="outlined" onClick={() => router.back()}>
                  Back
                </Button>
              </ActionsLeftSC>
              <ActionsRightSC>
                {
                  template?.id && (
                    <ActionLinkSC
                      variant="test"
                      href={`${ROUTES.CMS_EMAIL_TEMPLATES_TEST}/${template.id}`}
                    >
                      Go to Test
                    </ActionLinkSC>
                  )
                }
                <Button
                  type="submit"
                  color="primary"
                  variant="contained"
                >
                  Save
                </Button>
              </ActionsRightSC>
            </ActionsSC>
          </FormSC>
        )
      }
    </Formik>
  );
};

EmailTemplateForm.propTypes = {
  locales: PropTypes.arrayOf(PropTypes.string).isRequired,
  events: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  })).isRequired,
  template: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
};

EmailTemplateForm.defaultProps = {
  template: undefined,
};

export default EmailTemplateForm;

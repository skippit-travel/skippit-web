import Status from 'utils/vars/commons/status';

export type EmailTranslationDef = {
  id: '' | number;
  locale: string;
  subject: string;
  body: string;
};

export type EmailParamDef = {
  key: string;
  value: string;
};

export type EmailTemplateTestDef = {
  locale?: string;
  email?: string;
  params: EmailParamDef[];
};

export type EmailTemplateDef = {
  id: number;
  event: string;
  translations: { [locale: string]: EmailTranslationDef };
  test?: EmailTemplateTestDef;
};

export const EmptyTemplateTest: EmailTemplateTestDef = {
  locale: '',
  email: '',
  params: [],
};
export const EmptyTranslation: EmailTranslationDef = {
  id: '',
  locale: '',
  subject: '',
  body: '',
};
export type EmailTemplateFormDef = Omit<EmailTemplateDef, 'id'> & {
  id: '' | number;
}
export const getEmptyTemplate = (event?: string) => ({
  id: '',
  event: event ?? '',
  status: Status.ACTIVE,
  translations: {
    en: EmptyTranslation,
  },
}) as EmailTemplateFormDef;

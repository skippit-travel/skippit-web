import Status from 'utils/vars/commons/Status';

export const EmptyLanguage: LanguageDef = {
  id: '',
  status: Status.ACTIVE,
  code: '',
  iso: '',
  descr: '',
  label: '',
  description: '',
};

type LanguageDef  = {
  id: '' | number,
  status: Status
  code: string,
  iso: string,
  descr?: string,
  label?: string,
  description?: string,
};

export type LanguageTableRowDef = LanguageDef & {
  edited?: boolean;
};

export const EmptyLanguageRow: LanguageTableRowDef = {
  ...EmptyLanguage,
  edited: true,
};

export default LanguageDef;

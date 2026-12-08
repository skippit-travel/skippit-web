import Status from 'utils/vars/commons/Status';

type LanguageDef  = {
  id: '' | number,
  status: Status
  code: string,
  iso: string,
  descr?: string,
  label?: string,
  description?: string,
};

export default LanguageDef;

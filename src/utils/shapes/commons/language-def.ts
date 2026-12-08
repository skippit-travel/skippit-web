import Status from 'utils/vars/commons/status';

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

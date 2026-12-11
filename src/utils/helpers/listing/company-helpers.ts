import type { ParsedUrlQuery } from 'querystring';
import type { Translate } from 'i18n/use-i18n';
import api from 'actions/api';
import { paths } from 'actions/paths';
import Status from 'utils/vars/commons/status';
import type CompanyDef from 'utils/shapes/general/company-def';

export const CompanyEmpty = {
  id: '',
  status: undefined,
};

export const CompanyInitialValues: CompanyDef = {
  id: '',
  status: Status.DRAFT,
  registeredName: '',
  brandName: '',
  country: {
    id: '',
  },
  state: '',
  city: '',
  zip: '',
  address: '',
  address2: '',
  phone: {
    dialCode: '+30',
    rawValue: '',
    value: '',
  },
  email: '',
  website: '',
  vatCode: '',
  vatNumber: '',
  directorName: '',
  logo: undefined,
};

export function validateCompany(values: CompanyDef) {
  const errors: Partial<Record<keyof CompanyDef, string>> = {};

  if (!values.registeredName || values.registeredName === '') {
    errors.registeredName = 'settings.company.registeredName.required';
  }
  if (!values.brandName || values.brandName === '') {
    errors.brandName = 'settings.company.brandName.required';
  }
  if (!values.country?.id) {
    errors.country = 'settings.company.country.required';
  }
  if (!values.city || values.city === '') {
    errors.city = 'settings.company.city.required';
  }
  if (!values.zip || values.zip === '') {
    errors.zip = 'settings.company.zip.required';
  }
  if (!values.address || values.address === '') {
    errors.address = 'settings.company.address.required';
  }
  if (!values.phone || !Object.keys(values.phone).length) {
    errors.phone = 'settings.company.phone.required';
  }
  if (!values.email || values.email === '') {
    errors.email = 'settings.company.email.required';
  }
  if (!values.vatCode || values.vatCode === '') {
    errors.vatCode = 'settings.company.vatCode.required';
  }
  if (!values.vatNumber || values.vatNumber === '') {
    errors.vatNumber = 'settings.company.vatNumber.required';
  }
  if (!values.directorName || values.directorName === '') {
    errors.directorName = 'settings.company.directorName.required';
  }

  return errors;
}

export function getCompanyTextGenerator(t: Translate) {
  return (param: string, query: ParsedUrlQuery) => {
    return {
      id: async () => {
        const res = await api.get<string>(paths.companyName(String(query.id)));
        return t('crumb.settings.companies.edit', { name: res.data });
      },
    }[param];
  };
}

export function getCompanyDefaultTextGenerator(paths: string[]) {
  return `crumb.${paths.filter(path => isNaN(parseInt(path))).join('.')}`;
}

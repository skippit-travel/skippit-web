import { Backend, ajaxService } from 'actions';
import Status from 'utils/vars/commons/Status';
import { isPhoneValid } from 'utils/helpers/phone-helpers';

export const CompanyEmpty = {
  id: '',
  status: undefined,
};

export const CompanyInitialValues = {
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
  logo: null,
};

export function validateCompany(values) {
  const errors = {};

  if (!values.registeredName || values.registeredName === '') {
    errors.registeredName = 'settings.company.registeredName.required';
  }
  if (!values.brandName || values.brandName === '') {
    errors.brandName = 'settings.company.brandName.required';
  }
  if (!values.country || values.country === '') {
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
  if (!values.phone || values.phone === '' || !Object.keys(values.phone).length) {
    errors.phone = 'settings.company.phone.required';
  }
  // else if (!isPhoneValid(values.phone.value, values.phone.country)) {
  //   errors.phone = "settings.company.phone.length";
  // }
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

export function getCompanyTextGenerator(t) {
  return(param, query) => {
    return {
      "id": async () => {
        const res = await ajaxService.get(Backend.SETTINGS_COMPANY_NAME(query.id));
        return t('crumb.settings.companies.edit', { name: res.data });
      }
    }[param];
  };
}

export function getCompanyDefaultTextGenerator(paths) {
  return `crumb.${paths.filter(path => isNaN(parseInt(path))).join('.')}`;
}
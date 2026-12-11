import PhoneDef from 'utils/shapes/general/phone-def';
import { ImageDef } from 'utils/shapes/general/image-shape';
import { CountryDef } from 'utils/shapes/commons/location-shapes';

type CompanyDef = {
  id: number | string,
  status?: string,
  registeredName: string,
  brandName: string,
  country: Omit<Partial<CountryDef>, 'id'> & { id: number | '' },
  state?: string,
  city: string,
  zip: string,
  address: string,
  address2?: string,
  phone?: PhoneDef,
  email: string,
  website?: string,
  vatCode: string,
  vatNumber: string,
  directorName: string,
  logo?: ImageDef,
};

export default CompanyDef;

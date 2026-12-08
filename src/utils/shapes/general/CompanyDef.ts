import PhoneDef from 'utils/shapes/general/PhoneDef';
import { ImageDef } from 'utils/shapes/general/ImageShape';
import { CountryDef } from 'utils/shapes/commons/LocationShapes';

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
  phone: PhoneDef,
  email: string,
  website?: string,
  vatCode: string,
  vatNumber: string,
  directorName: string,
  logo?: ImageDef,
};

export default CompanyDef;

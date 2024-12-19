import CompanyDef from 'utils/shapes/general/CompanyDef';
import { transformImage } from 'utils/transform/transform-image';

export default function transformCompanyDetails(data: any): CompanyDef {
  return {
    id: data.id,
    status: data.status,
    registeredName: data.registeredName ?? '',
    brandName: data.brandName ?? '',
    country: data.country ?? { id: '' },
    city: data.city ?? '',
    state: data.state ?? '',
    zip: data.zip ?? '',
    address: data.address ?? '',
    address2: data.address2 ?? '',
    phone: data.phone,
    email: data.email ?? '',
    website: data.website ?? '',
    vatCode: data.vatCode ?? '',
    vatNumber: data.vatNumber ?? '',
    directorName: data.directorName ?? '',
    logo: transformImage(data.logo),
  }
}
import CompanyDef from 'utils/shapes/general/company-def';
import type * as Api from 'utils/shapes/api-types';

export default function transformCompanyDetails(data: Api.CompanyDetailsResponse): CompanyDef {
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
    logo: data.logo?.id ? { ...data.logo, alt: data.logo.alt ?? '' } : undefined,
  }
}
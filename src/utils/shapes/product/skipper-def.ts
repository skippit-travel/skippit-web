import type * as Api from 'utils/shapes/api-types';
import type UserDef from 'utils/shapes/commons/user-def';
import type PhoneDef from 'utils/shapes/general/phone-def';

export type SkipperTeaserDef = Omit<Api.SkipperSearchResultResponse, 'user' | 'completedTrips' | 'offer' | 'priceBasis'> & {
  user: Partial<UserDef>;
  completedTrips?: number;
  offer?: Api.OfferResponse | null;
  priceBasis?: Api.PriceBasis;
};

type SkipperDef = Omit<Api.SkipperProfileResponse, 'user'> & { user: Partial<UserDef> };

export type ListingSkipperDef = Omit<Api.SkipperProfileResponse, 'user' | 'languages' | 'qualifications' | 'requireApproval'> &
  Pick<Api.SkipperListingDto, 'email' | 'rejectionReason'> & {
    firstName: string;
    lastName: string;
    birthday: string;
    phone: PhoneDef;
    languages: Api.LanguageResponse[];
    qualifications: Api.SkipperQualificationResponse[];
    company: Api.CompanyDetailsResponse;
    userPhoto: Api.ImageResponse;
    idPhotos: Api.ImageResponse[];
  };

export default SkipperDef;

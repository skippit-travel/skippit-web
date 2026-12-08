import Product from 'utils/vars/product';
import TagDef from 'utils/shapes/commons/tag-def';
import Status from 'utils/vars/commons/status';
import { OfferDef } from 'utils/shapes/offer-shape';
import UserDef from 'utils/shapes/commons/user-def';
import FileDef from 'utils/shapes/general/file-def';
import PhoneDef from 'utils/shapes/general/phone-def';
import RatingDef from 'utils/shapes/general/rating-def';
import CompanyDef from 'utils/shapes/general/company-def';
import LicenceType from 'utils/vars/commons/licence-type';
import AccountType from 'utils/vars/commons/account-type';
import LanguageDef from 'utils/shapes/commons/language-def';
import { ImageDef } from 'utils/shapes/general/image-shape';
import AreaGroupDef from 'utils/shapes/commons/area-group-def';
import { RegionDef } from 'utils/shapes/commons/location-shapes';
import { SkipperQualificationDef } from 'utils/shapes/commons/qualification-def';

export type SkipperTeaserDef = {
  id: number;
  type: string;
  name: string;
  status?: Status;
  types: AccountType[];
  user: UserDef;
  userPhoto?: ImageDef; // TODO: possibly remove that and use 'user' prop
  rating?: RatingDef;
  offer: OfferDef | null;
  completedTrips: number;
  insertedAt: string;
};

type SkipperDef = {
  id: number;
  type: Product;
  status: Status;
  name: string;
  bio: string;
  types: AccountType[];
  languages: LanguageDef[];
  areaGroups: AreaGroupDef[];
  tags: TagDef[];
  licenceTypes: LicenceType[];
  qualifications?: SkipperQualificationDef[];
  galleryPhotos: ImageDef[];
  cv: FileDef;
  user: UserDef;
  completedTrips: number;
  insertedAt: string;
};

export type ListingSkipperDef = {
  id: number;
  type: Product;
  status: Status;
  name: string;
  firstName: string;
  lastName: string;
  birthday: string;
  phone: PhoneDef;
  bio: string;
  types: AccountType[];
  languages: LanguageDef[];
  regions: RegionDef[];
  areaGroups: AreaGroupDef[];
  licenceTypes: LicenceType[];
  qualifications: SkipperQualificationDef[];
  tags: TagDef[];
  company: CompanyDef;
  userPhoto: ImageDef;
  galleryPhotos: ImageDef[];
  idPhotos: ImageDef[];
  cv: FileDef;
  user: UserDef;
  completedTrips: number;
  insertedAt: string;
};

export default SkipperDef;

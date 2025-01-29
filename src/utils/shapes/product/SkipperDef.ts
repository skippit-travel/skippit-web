import Product from 'utils/vars/Product';
import Status from 'utils/vars/commons/Status';
import { OfferDef } from 'utils/shapes/OfferShape';
import UserDef from 'utils/shapes/commons/UserDef';
import FileDef from 'utils/shapes/general/FileDef';
import PhoneDef from 'utils/shapes/general/PhoneDef';
import RatingDef from 'utils/shapes/general/RatingDef';
import CompanyDef from 'utils/shapes/general/CompanyDef';
import LicenceType from 'utils/vars/commons/LicenceType';
import AccountType from 'utils/vars/commons/AccountType';
import LanguageDef from 'utils/shapes/commons/LanguageDef';
import { ImageDef } from 'utils/shapes/general/ImageShape';
import AreaGroupDef from 'utils/shapes/commons/AreaGroupDef';
import { RegionDef } from 'utils/shapes/commons/LocationShapes';
import { SkipperQualificationDef } from 'utils/shapes/commons/QualificationDef';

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
  tags: any[];
  licenceTypes: LicenceType[];
  qualifications?: SkipperQualificationDef[];
  // company: CompanyDef;
  // userPhoto: ImageDef;
  galleryPhotos: ImageDef[];
  // idPhotos: ImageDef[];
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
  tags: any[];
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

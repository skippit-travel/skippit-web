import type * as Api from 'utils/shapes/api-types';

type QualificationDef = Api.QualificationResponse;

export type SkipperQualificationDef = Api.SkipperProfileQualificationResponse & Partial<Pick<Api.SkipperQualificationResponse, 'photo'>>;

export default QualificationDef;

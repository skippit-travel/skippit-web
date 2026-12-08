import { ImageDef } from 'utils/shapes/general/ImageShape';
import { QualificationType } from 'utils/vars/commons/QualificationType';

type QualificationDef = {
  id: number;
  title: string;
  country?: string;
  type: QualificationType;
};

export type SkipperQualificationDef = {
  id: number;
  qualification: QualificationDef;
  other: string;
  photo: ImageDef;
};

export default QualificationDef;

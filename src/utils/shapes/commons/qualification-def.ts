import { ImageDef } from 'utils/shapes/general/image-shape';
import { QualificationType } from 'utils/vars/commons/qualification-type';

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

import { ImageDef } from 'utils/shapes/general/ImageShape';
import { QualificationType } from 'utils/vars/commons/QualificationType';

type QualificationDef = {
  title: string;
  country: string;
  type: QualificationType;
};

export type QualificationTableRowDef = Omit<QualificationDef, 'type'> & {
  type?: QualificationType;
  edited?: boolean;
};

export type SkipperQualificationDef = {
  id: number,
  qualification: QualificationDef,
  other: string,
  photo: ImageDef,
};

export const EmptyQualificationRow: QualificationTableRowDef = {
  title: '',
  country: '',
  edited: true,
};

export default QualificationDef;

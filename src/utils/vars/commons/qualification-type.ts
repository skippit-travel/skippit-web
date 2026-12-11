import type * as Api from 'utils/shapes/api-types';

export const QualificationType = {
  GENERIC: 'GENERIC',
  LICENCE: 'LICENCE',
} as const satisfies Record<string, Api.QualificationType>;
export type QualificationType = Api.QualificationType;

export const QualificationTypeOptions = [
  { label: QualificationType.GENERIC, value: QualificationType.GENERIC },
  { label: QualificationType.LICENCE, value: QualificationType.LICENCE },
];

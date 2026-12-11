import type * as Api from 'utils/shapes/api-types';

const CrewStep = {
  STEP_0: 'STEP_0',
  STEP_1: 'STEP_1',
  STEP_2: 'STEP_2',
  STEP_3: 'STEP_3',
  STEP_4: 'STEP_4',
} as const satisfies Record<string, Api.SkipperStep>;
type CrewStep = Api.SkipperStep;

export default CrewStep;

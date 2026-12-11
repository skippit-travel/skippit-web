import CrewStep from 'utils/vars/product/crew/crew-step';

export type StepDef = {
  order: number,
  label: string,
  path: string,
  back?: string,
  next?: string,
  isFirst?: boolean,
  isLast?: boolean,
};

export type ListingStep = Exclude<CrewStep, typeof CrewStep.STEP_0>;

export type ListingSteps = Record<ListingStep, StepDef>;

export const stepOrder = (steps: ListingSteps, step: CrewStep) => (step === CrewStep.STEP_0 ? 0 : steps[step].order);
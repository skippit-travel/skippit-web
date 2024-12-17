import CrewStep from 'utils/vars/product/crew/CrewStep';

export type StepDef = {
  order: number,
  label: string,
  path: string,
  back?: string,
  next?: string,
  isFirst?: boolean,
  isLast?: boolean,
};

export type ListingSteps = {
  [key in CrewStep]: StepDef;
};
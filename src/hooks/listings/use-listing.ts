import { useRouter } from 'next/router';
import Permission from 'auth/permission';
import { checkPermissions, refreshToken, useAuthenticated } from 'auth/auth-store';
import CrewStep from 'utils/vars/product/crew/crew-step';
import { stepOrder, type ListingStep, type ListingSteps } from 'utils/helpers/listing/listing-types';
import { useNotification } from 'components/general/notification';

export type DraftSaveOptions = { navigation?: 'back' | 'next'; redirectStep?: ListingStep; redirectPath?: string };
type StepValues = { step: CrewStep };

type Options<V extends StepValues> = {
  steps: ListingSteps;
  draftSave: (values: V) => Promise<unknown> | undefined;
  submit: (values: V) => Promise<unknown>;
};

const stepKeys = (steps: ListingSteps) => Object.keys(steps) as ListingStep[];

function getLastVisitedStep(steps: ListingSteps, lastVisitedStep: CrewStep, currentStep: ListingStep, redirectStep?: ListingStep) {
  let newLastVisitedStep: ListingStep | undefined;

  if (redirectStep && steps[redirectStep].order > steps[currentStep].order) {
    // if we're redirecting through aside nav, and the step we're redirecting to, is after current step,
    // then we want last visited step to be the previous of the one we're redirecting to.
    newLastVisitedStep = stepKeys(steps).find(stepKey => steps[stepKey].path === steps[redirectStep].back);
  } else {
    // If we're redirecting through bottom button navigations, or through aside nav, but we're going to a step before the current,
    // then we want last visited step to be the current.
    newLastVisitedStep = currentStep;
  }

  // if the new last visited step we calculated is after the already set last visited step, use the new one.
  // else use previous one
  const newOrder = newLastVisitedStep ? steps[newLastVisitedStep].order : 0;
  return newLastVisitedStep && newOrder > stepOrder(steps, lastVisitedStep) ? newLastVisitedStep : lastVisitedStep;
}

export default function useListing<V extends StepValues>({ steps, draftSave, submit }: Options<V>) {
  const router = useRouter();
  const { authorities } = useAuthenticated();
  const { notifyError } = useNotification();
  const currentStep = stepKeys(steps).find(stepKey => steps[stepKey].path === router.asPath);

  const onDraftSave = (values: V, { navigation, redirectStep, redirectPath }: DraftSaveOptions) => {
    const lastVisitedStep = currentStep ? getLastVisitedStep(steps, values.step, currentStep, redirectStep) : values.step;
    return draftSave({
      ...values,
      ...(lastVisitedStep ? { step: lastVisitedStep } : {}),
    })?.then(() => {
      // If user does not have BUSINESS authority refresh the token,
      // since the backend should have added the authority if save was successful
      if (!checkPermissions(authorities, [Permission.BUSINESS])) {
        refreshToken(false);
      }

      const target = navigation && currentStep ? steps[currentStep][navigation] : undefined;
      if (target) {
        router.push(target);
      } else if (redirectStep) {
        router.push(steps[redirectStep].path);
      } else if (redirectPath) {
        router.push(redirectPath);
      }
    }, () => notifyError('listing.save.failed'));
  };

  const onSubmit = (values: V) => {
    const step = stepKeys(steps).find(stepKey => steps[stepKey].isLast) ?? values.step;

    return submit({ ...values, step }).catch(() => notifyError('listing.save.failed'));
  };

  return {
    steps,
    currentStep,
    onDraftSave,
    onSubmit,
  };
}

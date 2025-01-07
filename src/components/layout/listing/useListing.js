import { useRouter } from 'next/router';
import { useMemo, useCallback } from 'react';
import { AuthUtils, Permission, refreshToken, useAuthenticated } from 'auth';

function getLastVisitedStep(steps, lastVisitedStep, currentStep, redirectStep) {
  let newLastVisitedStep;

  if (redirectStep && steps[redirectStep].order > steps[currentStep].order) {
    // if we're redirecting through aside nav, and the step we're redirecting to, is after current step,
    // then we want last visited step to be the previous of the one we're redirecting to.
    newLastVisitedStep = Object.keys(steps).filter(stepKey => steps[stepKey].path === steps[redirectStep].back)[0];
  } else {
    // If we're redirecting through bottom button navigations, or through aside nav, but we're going to a step before the current,
    // then we want last visited step to be the current.
    newLastVisitedStep = currentStep;
  }

  // if the new last visited step we calculated is after the already set last visited step, use the new one.
  // else use previous one
  return steps[newLastVisitedStep]?.order > (steps[lastVisitedStep]?.order ?? 0) ? newLastVisitedStep : lastVisitedStep;
}

export default function useListing({ steps, draftSave, submit }) {
  const router = useRouter();
  const { authorities } = useAuthenticated();
  const currentStep = useMemo(() => Object.keys(steps).filter(stepKey => steps[stepKey].path === router.asPath)[0], [steps, router.asPath]);

  //
  // Draft save
  //
  // values: The listing values
  // options: { navigation, redirectStep, redirectPath }
  const onDraftSave = useCallback(
    (values, { navigation, redirectStep, redirectPath }) => {
      const lastVisitedStep = getLastVisitedStep(steps, values.step, currentStep, redirectStep);
      return draftSave({
        ...values,
        ...(lastVisitedStep ? { step: lastVisitedStep } : {}),
      }).then(() => {
        // If user does not have BUSINESS authority refresh the token,
        // since the backend should have added the authority if save was successful
        if (!AuthUtils.checkPermissions(authorities, [Permission.BUSINESS])) {
          refreshToken(false);
        }

        if (navigation) {
          router.push(steps[currentStep][navigation]);
        } else if (steps[redirectStep]) {
          router.push(steps[redirectStep].path);
        } else if (redirectPath) {
          router.push(redirectPath);
        }
      });
    },
    [router, steps, currentStep, authorities, draftSave]
  );

  //
  // On submit
  //
  const onSubmit = useCallback(
    values => {
      const step = Object.keys(steps).filter(stepKey => steps[stepKey].isLast)?.[0];

      return submit({ ...values, step });
    },
    [steps, submit]
  );

  return {
    steps,
    currentStep,
    onDraftSave,
    onSubmit,
  };
}

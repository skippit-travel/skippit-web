import { useMemo, useCallback } from 'react';
import { useRouter } from 'next/router';
import { AuthUtils, Permission, refreshToken, useAuthenticated } from 'auth';

function getLastVisitedStep(values, steps, currentStep, navigation, redirectStep) {
  let lastVisitedStep;

  if (redirectStep) {
    lastVisitedStep = Object.keys(steps)
      .filter(stepKey => steps[stepKey].path === steps[currentStep].back)[0];
  }
  else {
    lastVisitedStep = currentStep;
  }

  return steps[lastVisitedStep]?.order > (steps[values.step]?.order ?? 0)
    ? lastVisitedStep
    : values.step;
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
  const onDraftSave = useCallback((values, { navigation, redirectStep, redirectPath }) => {
    const lastVisitedStep = getLastVisitedStep(values, steps, currentStep, navigation, redirectStep);
    return draftSave({
      ...values,
      ...(lastVisitedStep ? { step: lastVisitedStep } : {})
    })
      .then(() => {

        // If user does not have BUSINESS authority refresh the token,
        // since the backend should have added the authority if save was successful
        if (!AuthUtils.checkPermissions(authorities, [Permission.BUSINESS])) {
          refreshToken(false);
        }

        if (navigation) {
          router.push(steps[currentStep][navigation]);
        }
        else if (steps[redirectStep]) {
          router.push(steps[redirectStep].path);
        }
        else if (redirectPath) {
          router.push(redirectPath);
        }
      });
  }, [router, steps, currentStep, authorities, draftSave]);

  //
  // On submit
  //
  const onSubmit = useCallback(values => {
    const step = Object.keys(steps)
      .filter(stepKey => steps[stepKey].isLast)
      ?.[0];

    return submit({ ...values, step });
  }, [steps, submit]);

  return {
    steps,
    currentStep,
    onDraftSave,
    onSubmit
  }
}
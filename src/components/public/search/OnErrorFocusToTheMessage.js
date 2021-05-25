import React, { useEffect } from 'react';
import { useFormikContext } from 'formik';

const OnErrorFocusToTheMessage = () => {
  const { isSubmitting, isValidating, errors } = useFormikContext();

  useEffect(() => {
    // Get all keys of the error messages.
    const keys = Object.keys(errors);

    // Whenever there are errors and the form is submitting but finished validating.
    if (keys.length > 0 && isSubmitting && !isValidating) {
      // We grab the first input element that error by its name.
      const errorElement = document.querySelector(
        `input[name="${keys[0]}"]`,
      );

      if (errorElement) {
        // When there is an input, scroll this input into view.
        errorElement.focus();
      }

      console.log(keys);
    }
  }, [isSubmitting, isValidating, errors]);

  return null;
};

export default OnErrorFocusToTheMessage;

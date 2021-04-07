import { useState } from 'react';
import { useRouter } from 'next/router';
import { register } from 'auth/auth-actions';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';

export default function useRegister(roles) {
  const router = useRouter();
  const [errors, setErrors] = useState(undefined);
  function onSubmit(values, { setSubmitting }) {
    const submitValues = {
      roles,
      email: values.email,
      firstName: values.firstName,
      lastName: values.lastName,
      password: values.password,
      passwordRepeat: values.passwordRepeat,
      acceptTerms: values.acceptTerms,
    };
    register(submitValues)
      .then(res => {
        if (res.status === HttpResponseCode.CREATED) {
          router.push(ROUTES.REGISTER_PHOTO);
        }
      })
      .catch(err => {
        if (err.response.status === HttpResponseCode.BAD_REQUEST) {
          setErrors(err.response.data.validationErrors?.map(e => e.code));
        } else {
          setErrors([`auth.register.${err.response.status}`]);
        }
        setSubmitting(false);
      });
  }

  return {
    errors,
    onSubmit,
  };
}

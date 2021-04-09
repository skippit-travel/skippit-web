import { useState } from 'react';
import { useRouter } from 'next/router';
import { register } from 'auth/auth-actions';
import ROUTES from 'utils/vars/routes';
import { HttpResponseCode } from 'utils/vars/commons/http';
import useSocialAuth from 'components/auth/social/useSocialAuth';

export default function useRegister(roles) {
  const router = useRouter();
  const [errors, setErrors] = useState(undefined);
  const { facebookSuccess, twitterRedirect, googleRedirect } = useSocialAuth({ roles });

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

  async function onFacebookLogin(token) {
    try {
      const res = await facebookSuccess(token);
      if (res.status === HttpResponseCode.CREATED) {
        router.push(ROUTES.REGISTER_PHOTO);
      } else {
        router.push(router.query.from ?? ROUTES.HOME);
      }
    } catch (err) {
      setErrors([err.response.status]);
    }
  }

  return {
    errors,
    onSubmit,
    onFacebook: onFacebookLogin,
    onTwitter: twitterRedirect,
    onGoogle: googleRedirect,
  };
}

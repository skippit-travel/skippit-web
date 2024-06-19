import { useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import Role from 'auth/Role';
import ROUTES from 'utils/vars/routes';
import Backend from 'actions/Backend';
import { getRedirect } from 'utils/helpers/router-helpers';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { loadingService } from 'components/general/loading';
import useSocialAuth from 'components/auth/social/useSocialAuth';

export default function useRegister(roles) {
  const router = useRouter();
  const [errors, setErrors] = useState(undefined);
  const { facebookSuccess, twitterRedirect, googleRedirect } = useSocialAuth({ roles });

  function onSubmit(values, { setSubmitting }) {
    loadingService.show();
    const submitValues = {
      roles,
      email: values.email,
      firstName: values.firstName,
      lastName: values.lastName,
      password: values.password,
      passwordRepeat: values.passwordRepeat,
      acceptTerms: values.acceptTerms,
    };
    return axios.post(Backend.AUTHENTICATION_REGISTER.url, submitValues)
      .then(res => {
        if (res.status === HttpResponseCode.CREATED) {
          router.replace(roles.includes(Role.BUSINESS)
            ? ROUTES.LISTING_CREW
            : { pathname: ROUTES.REGISTER_PHOTO, query: router.query }
          );
        }
      })
      .catch(err => {
        if (err.response.status === HttpResponseCode.BAD_REQUEST) {
          setErrors(err.response.data.validationErrors?.map(e => e.code));
        } else {
          setErrors([`auth.register.${err.response.status}`]);
        }
        setSubmitting(false);
      })
      .finally(() => loadingService.hide());
  }

  async function onFacebookLogin(token) {
    try {
      const res = await facebookSuccess(token);
      if (res.status === HttpResponseCode.CREATED) {
        router.push(roles.includes(Role.BUSINESS)
          ? ROUTES.LISTING_CREW
          : { pathname: ROUTES.REGISTER_PHOTO, query: router.query }
        );
      } else {
        router.replace(getRedirect(router.query, ROUTES.HOME));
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

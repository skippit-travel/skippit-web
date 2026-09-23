import Role from 'auth/Role';
import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import Backend from 'actions/Backend';
import backendClient from 'actions/backend-client';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { getRedirect } from 'utils/helpers/router-helpers';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { loadingService } from 'components/general/loading';
import useSocialAuth from 'components/auth/social/useSocialAuth';
import useCreateDraftSkipper from 'hooks/listings/useCreateDraftSkipper';

export default function useRegister(roles) {
  const { t } = useI18n();
  const router = useRouter();
  const createDraftSkipper = useCreateDraftSkipper();
  const [errors, setErrors] = useState(undefined);
  const { facebookSuccess, twitterRedirect, googleRedirect } = useSocialAuth({ roles });

  function doRegisterRedirect() {
    if (roles.includes(Role.BUSINESS)) {
      createDraftSkipper();
    }
    else {
      router.push({ pathname: ROUTES.REGISTER_PHOTO, query: router.query });
    }
  }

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
    return backendClient.post(Backend.AUTHENTICATION_REGISTER.url, submitValues, { skipAuthRefresh: true })
      .then(res => {
        if (res.status === HttpResponseCode.CREATED) {
          doRegisterRedirect();
        }
      })
      .catch(err => {
        if (err.response?.status === HttpResponseCode.BAD_REQUEST) {
          setErrors(err.response.data.validationErrors?.map(e => t(e.code)));
        } else {
          setErrors([t(`auth.register.${err.response?.status}`)]);
        }
        setSubmitting(false);
      })
      .finally(() => loadingService.hide());
  }

  async function onFacebookLogin(token) {
    try {
      const res = await facebookSuccess(token);
      if (res.status === HttpResponseCode.CREATED) {
        doRegisterRedirect();
      } else {
        router.replace(getRedirect(router.query, ROUTES.HOME));
      }
    } catch (err) {
      setErrors([t(err.response.status)]);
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

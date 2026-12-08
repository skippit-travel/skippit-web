import { useState } from 'react';
import type { FormikHelpers } from 'formik';
import Role from 'auth/Role';
import useI18n from 'i18n/useI18n';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { trackLoading } from 'components/general/loading/loading-store';
import useSocialAuth from 'components/auth/social/useSocialAuth';
import useCreateDraftSkipper from 'hooks/listings/useCreateDraftSkipper';
import type { RegisterValues } from 'components/auth/register/RegisterForm';

type ValidationErrors = { validationErrors?: { code: string }[] };

export default function useRegister(roles: string[]) {
  const { t } = useI18n();
  const router = useRouter();
  const createDraftSkipper = useCreateDraftSkipper();
  const [errors, setErrors] = useState<string[]>();
  const { facebookSuccess, twitterRedirect, googleRedirect } = useSocialAuth({ roles, onCreated: doRegisterRedirect });

  function doRegisterRedirect() {
    if (roles.includes(Role.BUSINESS)) {
      createDraftSkipper();
    }
    else {
      router.push({ pathname: ROUTES.REGISTER_PHOTO, query: router.query });
    }
  }

  function onSubmit(values: RegisterValues, { setSubmitting }: FormikHelpers<RegisterValues>) {
    const submitValues = {
      roles,
      email: values.email,
      firstName: values.firstName,
      lastName: values.lastName,
      password: values.password,
      passwordRepeat: values.passwordRepeat,
      acceptTerms: values.acceptTerms,
    };
    return trackLoading(api.post(paths.authRegister, submitValues, { skipAuthRefresh: true }))
      .then(res => {
        if (res.status === HttpResponseCode.CREATED) {
          doRegisterRedirect();
        }
      })
      .catch(err => {
        if (isAxiosError<ValidationErrors>(err) && err.response?.status === HttpResponseCode.BAD_REQUEST) {
          setErrors(err.response.data.validationErrors?.map(e => t(e.code)));
        } else {
          setErrors([t(`auth.register.${isAxiosError(err) ? err.response?.status : undefined}`)]);
        }
        setSubmitting(false);
      });
  }

  async function onFacebookLogin(token: string) {
    try {
      await facebookSuccess(token);
    } catch (err) {
      setErrors([t(`auth.register.${isAxiosError(err) ? err.response?.status : undefined}`)]);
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

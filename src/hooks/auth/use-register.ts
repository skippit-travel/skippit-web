import { useState } from 'react';
import type { FormikHelpers } from 'formik';
import Role from 'auth/role';
import useI18n from 'i18n/use-i18n';
import api, { isAxiosError } from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import { HttpResponseCode } from 'utils/vars/commons/http';
import { trackLoading } from 'components/general/loading/loading-store';
import useSocialAuth from 'hooks/auth/use-social-auth';
import useCreateDraftSkipper from 'hooks/listings/use-create-draft-skipper';
import type { RegisterValues } from 'components/auth/register/register-form';

type ValidationErrors = { errors?: { code: string }[] };

export default function useRegister(roles: string[]) {
  const { t, locale } = useI18n();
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

  function showFailure(err: unknown) {
    const response = isAxiosError<ValidationErrors>(err) ? err.response : undefined;
    const keys = response?.data.errors?.map(error => error.code) ?? [`auth.register.${response?.status}`];
    setErrors(keys.map(key => t(key, { _: t('general.failed') })));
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
      locale,
    };
    return trackLoading(api.post(paths.authRegister, submitValues, { skipAuthRefresh: true }))
      .then(res => {
        if (res.status === HttpResponseCode.CREATED) {
          doRegisterRedirect();
        }
      })
      .catch(err => {
        showFailure(err);
        setSubmitting(false);
      });
  }

  async function onFacebookLogin(token: string) {
    try {
      await facebookSuccess(token);
    } catch (err) {
      showFailure(err);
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

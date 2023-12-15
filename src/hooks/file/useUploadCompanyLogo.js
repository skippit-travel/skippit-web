import { useCallback } from 'react';
import { Backend, ajaxService } from 'actions';
import { getFormData } from 'utils/media-utils';
import { transformImage } from 'utils/transform/transform-image';
import { CompanyInitialValues } from 'utils/helpers/listing/company-helpers';

export default function useUploadCompanyLogo(companyId, crewId) {
  const onUpload = useCallback(setFieldValue => async acceptedFiles => {
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    const formData = await getFormData(acceptedFiles[0], { crewId: !companyId && crewId });

    const res = await ajaxService.post(Backend.SETTINGS_COMPANY_LOGO(companyId), formData, config);
    if (companyId) { // if companyId IS NOT null the response is the uploaded logo
      setFieldValue('company.logo', transformImage(res.data));
    }
    else { // if companyId IS null the response is the new company with the uploaded logo
      setFieldValue('company.id', res.data.id);
      setFieldValue('company.logo', transformImage(res.data.logo));
    }
  }, [companyId, crewId]);

  const onDelete = useCallback(setFieldValue => async () => {
    await ajaxService.delete(Backend.SETTINGS_COMPANY_LOGO(companyId));
    setFieldValue('company', CompanyInitialValues);
  }, [companyId]);

  return {
    onUpload,
    onDelete,
  };
}
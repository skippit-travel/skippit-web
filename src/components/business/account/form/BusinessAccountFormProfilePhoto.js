import React from 'react';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import { CommonsUtils, FileUtils } from 'utils';
import { Formik, Form } from 'formik';
import Dropzone from 'react-dropzone'
import { Button } from 'components/general/button';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

import "scss/business/account/form/business-account-form-photos.scss";

const BusinessAccountFormProfilePhoto = ({initialValues, updateAccount, history, t}) => {

	function onSubmit(values) {
		history.push("/profile/characteristics")
	}

	function onDrop(values, setFieldValue) {
		return async acceptedFiles => {
			const data = new FormData();
			acceptedFiles.forEach(file => data.append('files', file));
			data.append('type', CommonsUtils.PhotoTypes.PROFILE);
			const res = await ajaxService.post(Backend.BUSINESS_ACCOUNT_PHOTOS, data);
			const photos = [...values.photos, ...res];
			setFieldValue('photos', photos);
			updateAccount({photos});
		};
	}

	function onDelete(values, id, setFieldValue) {
		return async () => {
			await ajaxService.delete(Backend.BUSINESS_ACCOUNT_PHOTOS, id);
			const photos = [...values.photos.filter(photo => photo.id !== id)];
			setFieldValue('photos', photos);
			updateAccount({photos});
		}
	}

	return (
		<Formik
			initialValues={initialValues}
			onSubmit={onSubmit}
			enableReinitialize={true}>
			{
				({values, setFieldValue}) => (
					<Form className="business-account-form-photos">
						<h1>Profile Photos</h1>

						<Dropzone onDrop={onDrop(values, setFieldValue)}>
							{({getRootProps, getInputProps}) => (
								<div className="business-account-form-photos__dropzone" {...getRootProps()}>
									<input {...getInputProps()} />
									<p>Drag 'n' drop some files here, or click to select files</p>
								</div>
							)}
						</Dropzone>

						<div className="business-account-form-photos__gallery">
							{
								values.photos && values.photos.length > 0 &&
								values.photos.map(photo => (
									<div key={photo.id} className="business-account-form-photos__gallery__photo">
										<img
											className="business-account-form-photos__gallery__img"
											alt={photo.alt}
											src={FileUtils.getImageUrl(photo.filename, FileUtils.SIZE_SMALL)} />
											<Button className="business-account-form-photos__gallery__photo-delete" onClick={onDelete(values, photo.id, setFieldValue)}>Delete</Button>
									</div>
								))
							}
						</div>

						<BusinessAccountFormButtons onBack={() => history.push("/profile/basics")} showNext={true} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormProfilePhoto));
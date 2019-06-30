import PropTypes from 'prop-types';
import React from 'react';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import { Formik, Form, Field } from 'formik';
import { CommonsUtils } from 'utils';
import { SelectField } from 'components/fields';
import Dropzone from 'react-dropzone';
import UploadDropzone from './UploadDropzone';
import UploadGallery from './UploadGallery';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const BusinessAccountFormLicence = ({initialValues, licences, updateAccount, updatePhotos, history, t}) => {

	function onBack() {
		history.push("/profile/characteristics");
	}

	function onSkip() {
		history.push("/profile/character");
	}

	async function onSubmit(values) {
		const valuesNew = {
			...values,
			licences: [...values.licences]
		};
		valuesNew.licences = valuesNew.licences.map(l => ({id:l}));
		await ajaxService.put(Backend.BUSINESS_ACCOUNT_LICENCE, valuesNew);
		updateAccount(valuesNew);
		history.push("/profile/character");
	}

	function onDrop(values, setFieldValue) {
		return async acceptedFiles => {
			const data = new FormData();
			acceptedFiles.forEach(file => data.append('files', file));
			data.append('type', CommonsUtils.PhotoTypes.LICENCE);
			const res = await ajaxService.post(Backend.BUSINESS_ACCOUNT_PHOTOS, data);
			const photos = [...values.photos, ...res];
			setFieldValue('photos', photos);
			updatePhotos(photos);
		};
	}

	async function onDelete(values, id, setFieldValue) {
		await ajaxService.delete(Backend.BUSINESS_ACCOUNT_PHOTOS, id);
		const photos = values.photos.filter(photo => photo.id !== id);
		setFieldValue('photos', photos);
		updatePhotos(photos);
	}

	return (
		<Formik
			initialValues={initialValues}
			validate={validate}
			onSubmit={onSubmit}
			enableReinitialize={true}>
			{
				({values, setFieldValue}) => (
					<Form>
						<h1>Licence</h1>
						{
							licences &&
							<Field
								name="licences"
								label={t("business.account.licence")}
								options={licences}
								labelProp="descr"
								valueProp="id"
								multiple={true}
								component={SelectField}/>
						}

						<Dropzone onDrop={onDrop(values, setFieldValue)}>
							{({getRootProps, getInputProps}) => (
								<UploadDropzone {...getRootProps()}>
									<input {...getInputProps()} />
									<p>Drag 'n' drop some files here, or click to select files</p>
								</UploadDropzone>
							)}
						</Dropzone>

						<UploadGallery
							photos={values.photos}
							onDelete={id => onDelete(values, id, setFieldValue)}
						/>

						<BusinessAccountFormButtons onBack={onBack} onSkip={onSkip}/>
					</Form>
				)
			}
		</Formik>
	)
};

function validate(values) {
	let errors = {};
	if ( values.licences.length === 0 ) errors.licences = 'Select at least one licence!';
	return errors;
}

BusinessAccountFormLicence.propTypes = {
	initialValues: PropTypes.object.isRequired,
	licences: PropTypes.array,
	updateAccount: PropTypes.func.isRequired,
	updatePhotos: PropTypes.func.isRequired,
	history: PropTypes.object.isRequired
};

export default React.memo(withI18n(BusinessAccountFormLicence));
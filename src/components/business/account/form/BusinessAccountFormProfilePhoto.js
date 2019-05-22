import styled from 'styled-components';
import React from 'react';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import { CommonsUtils, FileUtils } from 'utils';
import { Formik, Form } from 'formik';
import Dropzone from 'react-dropzone'
import { Button } from 'components/general/button';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const PhotosDropzone = styled.div`
	padding:5px 20px;
	border:2px dashed rgba(0, 0, 0, 0.23);
	border-radius:4px;
	cursor:pointer;
	&:focus {
		outline:none;
	}
`;
const Gallery = styled.div`
	margin-top: 40px;
	display: grid;
	grid-gap: 10px;
	grid-template-columns: repeat(4, 1fr);
`;
const GalleryPhoto = styled.div`
	width:100%;
	height:200px;
	position:relative;
`;
const GalleryImg = styled.img`
	width:100%;
	height:100%;
	object-fit:cover;
`;
const GalleryPhotoDelete = styled(Button)`
	position:absolute !important;
	top:5px !important;
	right:5px !important;
`;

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
					<Form>
						<h1>Profile Photos</h1>

						<Dropzone onDrop={onDrop(values, setFieldValue)}>
							{({getRootProps, getInputProps}) => (
								<PhotosDropzone {...getRootProps()}>
									<input {...getInputProps()} />
									<p>Drag 'n' drop some files here, or click to select files</p>
								</PhotosDropzone>
							)}
						</Dropzone>

						<Gallery>
							{
								values.photos && values.photos.length > 0 &&
								values.photos.map(photo => (
									<GalleryPhoto key={photo.id}>
										<GalleryImg
											alt={photo.alt}
											src={FileUtils.getImageUrl(photo.filename, FileUtils.SIZE_SMALL)} />
											<GalleryPhotoDelete onClick={onDelete(values, photo.id, setFieldValue)}>Delete</GalleryPhotoDelete>
									</GalleryPhoto>
								))
							}
						</Gallery>

						<BusinessAccountFormButtons onBack={() => history.push("/profile/basics")} showNext={true} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormProfilePhoto));
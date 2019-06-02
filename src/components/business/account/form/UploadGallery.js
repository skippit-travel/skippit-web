import PropTypes from 'prop-types';
import styled from 'styled-components';
import React from 'react';
import { FileUtils } from 'utils';
import { Button } from 'components/general/button';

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

const UploadGallery = ({photos, onDelete}) => (
	<Gallery>
		{
			photos && photos.length > 0 &&
			photos.map(photo => (
				<GalleryPhoto key={photo.id}>
					<GalleryImg
						alt={photo.alt}
						src={FileUtils.getImageUrl(photo.filename, FileUtils.SIZE_SMALL)} />
					<GalleryPhotoDelete onClick={() => onDelete(photo.id)}>Delete</GalleryPhotoDelete>
				</GalleryPhoto>
			))
		}
	</Gallery>
);

UploadGallery.propTypes = {
	photos: PropTypes.array.isRequired,
	onDelete: PropTypes.func
};

export default UploadGallery;
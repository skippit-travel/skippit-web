import styled from 'styled-components';
import React from 'react';
import { Link } from 'react-router-dom';
import { Paths, CommonsUtils, FileUtils } from 'utils';
import addDays from 'date-fns/addDays';
import qs from 'query-string';
import Chip from '@material-ui/core/Chip';
import { H3 } from 'components/general';

const Thumbnail = styled(Link)`
	height:150px;
	display:flex;
	justify-content:flex-start;
`;
const ThumbnailPhoto = styled.div`
	width:150px;
`;
const ThumbnailPhotoImg = styled.img`
	height:100%;
	width:100%;
	object-fit:cover;
`;
const ThumbnailInfo = styled.div`
	padding:1rem;
`;
const InfoHeading = styled(H3)`
	margin:0;
`;
const ThumbnailChips = styled.div`
	margin-top:1rem;
`;
const ThumbnailChip = styled(Chip)`
	&:not(:last-child) {
		margin-right:.5rem;
	}
`;

const BusinessAccountThumbnail = ({ account, location }) => {
	const { id, firstName, lastName, types } = account;

	const params = qs.parse(location.search);
	const from = params.date;
	const to = addDays(new Date(params.date), params.days - 1).toISOString();
	const search = qs.stringify({ from, to });

	const photo =
            account &&
            account.photos &&
            account.photos.length > 0 &&
            account.photos
                .filter(p => p.type === CommonsUtils.PhotoTypes.PROFILE);

	return (
		<Thumbnail to={{pathname: `${Paths.ACCOUNTS}/${id}`, search}}>
			<ThumbnailPhoto>
                {
                    photo && photo.length > 0 &&
                    <ThumbnailPhotoImg alt="profile" src={FileUtils.getImageUrl(photo[0].filename, FileUtils.SIZE_THUMBNAIL)}/>
                }
			</ThumbnailPhoto>
			<ThumbnailInfo>
				{
					firstName && lastName &&
					<InfoHeading>{firstName}&nbsp;{lastName}</InfoHeading>
				}
				{
					(!firstName || !lastName) &&
					<InfoHeading>Unknown</InfoHeading>
				}
				<ThumbnailChips>
					{
						types && types.map(t => <ThumbnailChip key={t} label={t} className="profile-thumbnail__info--chip" style={{cursor:'pointer'}}/>)
					}
				</ThumbnailChips>
			</ThumbnailInfo>
		</Thumbnail>
	);
}

export default BusinessAccountThumbnail;
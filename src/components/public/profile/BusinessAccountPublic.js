import styled from 'styled-components';
import React, { useCallback, useMemo } from 'react';
import { withRouter } from 'react-router-dom';
import { Paths, CommonsUtils, FileUtils } from 'utils';
import qs from 'query-string';
import Chip from '@material-ui/core/Chip';
import BusinessAccountPrices from './BusinessAccountPrices';

const Profile = styled.div`
	display:grid;
	grid-gap:1rem;
	grid-template-columns: 1fr 1fr 1fr;
	grid-template-areas:
		"image info book"
		"bio bio empty";
`;
const ProfilePhoto = styled.div`
	grid-area: image;
	img {
		width: 100%;
	}
`;
const ProfileInfo = styled.div`
	grid-area: info;
	display:flex;
	flex-direction:column;
	ul {
		display:flex;
		li:not(:last-child) {
			margin-right:1rem;
		}
	}
`;
const ProfileInfoItem = styled.div`
	margin: 0.4rem 0;
`;
const ProfileBook = styled.div`
	grid-area: book;
	justify-self:self-end;
`;
const ProfileBio = styled.p`
	grid-area: bio;
`;

const BusinessAccountPublic = ({account, history, location, match}) => {
	const { firstName, lastName, bio, phone, birthday, types, licences, languages, characters, workingAreas } = account;
	const { from, to } = qs.parse(location.search);
	const onBook = useCallback(() => {
		history.push({
			pathname: `${Paths.BOOK}/${match.params.id}`,
			search: location.search
		});
	}, [history, match, location.search]);

	const photo = useMemo(() =>
		account &&
		account.photos &&
		account.photos.length > 0 &&
		account.photos
			.filter(p => p.type === CommonsUtils.PhotoTypes.PROFILE)
	, [account]);

	if ( !account ) return null;
	return (
		<Profile>
			<ProfilePhoto>
				{
					photo && photo.length > 0 &&
					<img alt="profile" src={FileUtils.getImageUrl(photo[0].filename, FileUtils.SIZE_SMALL)}/>
				}
			</ProfilePhoto>
			<ProfileInfo>
				<ProfileInfoItem as="label">{firstName && lastName && `${firstName} ${lastName}`}</ProfileInfoItem>
				<ProfileInfoItem>
					{
						types &&
						types.map(t => <Chip key={t} label={t} />)
					}
				</ProfileInfoItem>
				{phone && <ProfileInfoItem as="label">{phone}</ProfileInfoItem>}
				{birthday && <ProfileInfoItem as="label">{birthday}</ProfileInfoItem>}
				{
					licences &&
					<ProfileInfoItem as="ul">{licences.map(l => <li key={l.id}>{l.descr}</li>)}</ProfileInfoItem>
				}
				{
					languages &&
					<ProfileInfoItem as="ul">{languages.map(l => <li key={l.id}>{l.descr}</li>)}</ProfileInfoItem>
				}
				{
					characters &&
					<ProfileInfoItem as="ul">{characters.map(c => <li key={c.id}>{c.descr}</li>)}</ProfileInfoItem>
				}
				{
					workingAreas &&
					<ProfileInfoItem as="ul">{workingAreas.map(wa => <li key={wa.id}>{wa.descr}</li>)}</ProfileInfoItem>
				}
			</ProfileInfo>
			<ProfileBook>
				<BusinessAccountPrices id={match.params.id} initialValues={{from, to}} onBook={onBook}/>
			</ProfileBook>
			<ProfileBio>
				{bio}
			</ProfileBio>
		</Profile>
	);
};

export default withRouter(BusinessAccountPublic)
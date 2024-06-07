import Image from 'next/image';
import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import Link from 'components/general/link/Link';
import StatusSwitch from 'components/general/StatusSwitch';
import Typography from 'components/general/typography/Typography';
import { EditIcon, RemoveRedEyeIcon, EventAvailableIcon } from 'components/general/icons'
import styled from 'styled-components';

const ListingsItemSC = styled.div`
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
  border-radius: 10px;
`;
const TopSC = styled.div`
  display: flex;
  text-decoration: none;
  gap: ${props => props.theme.space.xsmall};
  padding: ${props => props.theme.space.xsmall} ${props => props.theme.space.small};
`;
const BottomSC = styled.div`
  padding: 0 ${props => props.theme.space.small};
`;
const TopRightSC = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${props => props.theme.space.xxsmall} 0;
`;
const UserPhotoSC = styled(Image)`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 2px 4px rgb(0 0 0 / 15%);
`;
const StatusSwitchSC = styled(StatusSwitch)`
  align-self: end;
`;
const LinkSC = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space.small};
  padding: ${props => props.theme.space.xsmall} 0;
  color: ${props => props.theme.palette.primary.main};
  box-shadow: 0 1px 0 #ebebeb inset;
  text-decoration: none;
  &:hover {
    margin: 0 calc(${props => props.theme.space.small} * -1);
    padding: ${props => props.theme.space.xsmall} ${props => props.theme.space.small};
    background-color: #f5f5f5;
    box-shadow: none;
  }
  &:hover+a {
    box-shadow: none;
  }
`;

const CrewListingTeaser = ({ status, name, userPhoto, edit, availability, preview, onChangeStatus }) => {
  const { t } = useI18n();
  return (
    <ListingsItemSC>
      <TopSC href={preview} target="_blank">
        <UserPhotoSC
          width={80}
          height={80}
          src={userPhoto}
          alt={t('CrewListingTeaser.user-photo-alt')}
        />
        <TopRightSC>
          <Typography variant="h3">{name}</Typography>
          <StatusSwitchSC status={status} onChange={onChangeStatus} />
        </TopRightSC>
      </TopSC>
      <BottomSC>
        <LinkSC href={edit} color="primary" variant="contained">
          <EditIcon sx={{ fontSize: '20px' }} />
          {t('CrewListingTeaser.edit')}
        </LinkSC>
        <LinkSC href={availability} color="primary" variant="contained">
          <EventAvailableIcon sx={{ fontSize: '20px' }} />
          {t('CrewListingTeaser.availability')}
        </LinkSC>
        <LinkSC href={preview} target="_blank" color="primary" variant="contained">
          <RemoveRedEyeIcon sx={{ fontSize: '20px' }} />
          {t('CrewListingTeaser.preview')}
        </LinkSC>
      </BottomSC>
    </ListingsItemSC>
  );
};

CrewListingTeaser.propTypes = {
  status: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  userPhoto: PropTypes.string.isRequired,
  edit: PropTypes.string.isRequired,
  availability: PropTypes.string.isRequired,
  preview: PropTypes.string.isRequired,
  onChangeStatus: PropTypes.func,
};

export default CrewListingTeaser;

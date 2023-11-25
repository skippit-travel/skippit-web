import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
// import Image from 'next/image';
import Button from 'components/general/button';
import Link from 'components/general/link/Link';
import { EditIcon, NavigateNextIcon, EventAvailableIcon } from 'components/general/icons'
import styled from 'styled-components';

const ListingsItemSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.small};
  padding: ${props => props.theme.space.medium};
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
  border-radius: 10px;
`;
const TopSC = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;
const BottomSC = styled.div`
  grid-area: bottom;
  display: flex;
  justify-content: space-between;
`;
const LeftSC = styled.div`
  grid-area: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${props => props.theme.space.xsmall};
`;
const RightSC = styled.div`
  grid-area: right;
  display: flex;
  align-items: center;
`;
// const UserPhotoSC = styled(Image)`
const UserPhotoSC = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 2px 4px rgb(0 0 0 / 15%);
`;
const TitleSC = styled.span`
  font-weight: 500;
  font-size: ${props => props.theme.font.size.large};
`;
const DescriptionSC = styled.span`
  font-weight: 300;
  font-size: ${props => props.theme.font.size.medium};
`;
const ButtonSC = styled(Button)`
  && {
    gap: ${props => props.theme.space.xxsmall};
    text-transform: capitalize;
  }
`;

const ListingsItem = ({ icon, userPhoto, title, description, preview, edit, availability }) => {
  const { t } = useI18n();
  console.log(userPhoto)
  return (
    <ListingsItemSC>
      <TopSC href={preview}>
        <LeftSC>
          {/*{ icon ?? null }*/}
          <UserPhotoSC
            width={80}
            height={80}
            src={userPhoto}
            alt={t('business.listings.item.user-photo-alt')}
          />
          <TitleSC>{title}</TitleSC>
          <DescriptionSC>{description}</DescriptionSC>
        </LeftSC>
        <RightSC>
          <NavigateNextIcon />
        </RightSC>
      </TopSC>
      <BottomSC>
        <ButtonSC href={edit} color="primary" variant="contained">
          <EditIcon sx={{ fontSize: '20px' }} />
          {t('business.listings.item.edit')}
        </ButtonSC>
        <ButtonSC href={availability} color="primary" variant="contained">
          <EventAvailableIcon sx={{ fontSize: '20px' }} />
          {t('business.listings.item.availability')}
        </ButtonSC>
      </BottomSC>
    </ListingsItemSC>
  );
};

ListingsItem.propTypes = {
  icon: PropTypes.node,
  userPhoto: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  preview: PropTypes.string.isRequired,
  edit: PropTypes.string.isRequired,
  availability: PropTypes.string.isRequired,
};

export default ListingsItem;

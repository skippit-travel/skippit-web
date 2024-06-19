import ROUTES from 'utils/vars/routes';
import { useRouter } from 'next/router';
import Permission from 'auth/Permission';
import { useState, useEffect } from 'react';
import useUpload from 'hooks/file/useUpload';
import { Backend, ajaxService } from 'actions';
import Link from 'components/general/link/Link';
import { withAuth, useAuthenticated } from 'auth';
import { UploadType } from 'utils/vars/commons/file-vars';
import { getRedirect } from 'utils/helpers/router-helpers';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import UploadPhoto from 'components/settings/personal/UploadPhoto';
import { SIZE, getImageUrl, getUserPlaceholderImage } from 'utils/media-utils';
import styled from 'styled-components';

const OverlaySC = styled.div`
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 99;
  position: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.5);
`;
const ContainerSC = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.xxxlarge};
  flex-direction: column;
  padding: ${props => props.theme.space.xxxlarge};
  background: white;
  ${({ theme }) => theme.media.tablet`
    width: 500px;
    height: unset;
    gap: ${theme.space.large};
    padding: ${props => props.theme.space.large};
    border: 1px solid rgb(221, 221, 221);
    border-radius: ${props => props.theme.border.radius.primary};
  `}
  ${({ theme }) => theme.media.desktop`
    gap: ${theme.space.medium};
    padding: ${props => props.theme.space.medium};
  `}
`;
const TitleSC = styled(Typography)`
  && {
    text-align: center;
    font-weight: 600;
    font-size: ${props => props.theme.font.size.xlarge};
  }
`;
const ActionsSC = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
const SkipSC = styled(Link)`
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;
const DoneSC = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 5px 15px;
  border-radius: 4px;
  color: white; 
  background-color: #28282a;
  box-shadow: 0 3px 1px -2px rgb(0 0 0 / 20%),
              0 2px 2px 0px rgb(0 0 0 / 14%),
              0 1px 5px 0px rgb(0 0 0 / 12%);
  transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
              color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
  &:hover {
    background-color: #303f9f;
  }
`;

const RegisterUploadPhotoPage = () => {
  const { authorities } = useAuthenticated();
  const router = useRouter();
  const [photo, setPhoto] = useState();
  const { onUpload, onDelete } = useUpload();

  const href = authorities.includes(Permission.BUSINESS)
    ? ROUTES.LISTING_CREW
    : getRedirect(router.query, ROUTES.HOME);

  function onUploadLocal(acceptedFiles) {
    onUpload({
      uploadType: UploadType.USER,
      files: acceptedFiles,
    })
      .forEach(p => p.then(res => setPhoto(res.data)));
  }
  function onDeleteLocal() {
    onDelete(photo?.id)
      .then(() => setPhoto(undefined));
  }

  useEffect(() => {
    ajaxService.get(Backend.SETTINGS_IMAGE)
      .then(res => setPhoto(res.data));
  }, []);

  return (
    <LayoutDefault>
      <OverlaySC>
        <ContainerSC>
          <TitleSC variant="h1">Upload profile photo</TitleSC>
          <UploadPhoto
            value={getImageUrl(photo?.filename, SIZE.small)}
            placeholder={getUserPlaceholderImage().small}
            onUpload={onUploadLocal}
            onDelete={onDeleteLocal}
          />
          <ActionsSC>
            <SkipSC href={href}>Skip</SkipSC>
            {
              photo && <DoneSC href={href}>Done</DoneSC>
            }
          </ActionsSC>
        </ContainerSC>
      </OverlaySC>
    </LayoutDefault>
  );
};

export default withAuth(RegisterUploadPhotoPage);

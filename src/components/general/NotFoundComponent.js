import Image from 'next/image';
import useI18n from 'i18n/useI18n';
import styled from 'styled-components';
const NotFoundImage = '/img/404.png';

const ContentSC = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const NotFoundComponent = () => {
  const { t } = useI18n();
  return (
    <ContentSC>
      <Image
        width={1024}
        height={499}
        src={NotFoundImage}
        alt={t('general.not.found')}
      />
    </ContentSC>
  );
}

export default NotFoundComponent;

import PropTypes from 'prop-types';
// import Image from 'next/image';
import CloseIcon from '@mui/icons-material/Close';
import styled from 'styled-components';

const QualificationItemSC = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${props => props.theme.space.small};
  margin: ${props => props.theme.space.small} 0;
  padding: ${props => props.theme.space.xsmall};
  background: #fff;
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
`;
//const UploadImageSC = styled(Image)`
const UploadImageSC = styled.img`
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
  box-shadow: 0 0 1px 0 rgba(0,0,0,0.5);
`;
const TextSC = styled.span`
  flex: 1;
`;
const CloseIconSC = styled(CloseIcon)`
  && {
    font-size: 14px;
  }
`;
const DeleteItemSC = styled.button`
  margin: 0;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: none;
  border: none;
  outline: 0;
  cursor: pointer;
  border-radius: 50%;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.2);
`;

const QualificationItem = ({ title, photo, onRemove, className, t }) => (
  <QualificationItemSC className={className}>
    <UploadImageSC src={photo} alt="qualification" width={50} height={50} />
    <TextSC>{title}</TextSC>
    <DeleteItemSC
      type="button"
      onClick={onRemove}
    >
      <CloseIconSC />
    </DeleteItemSC>
  </QualificationItemSC>
);

QualificationItem.propTypes = {
  title: PropTypes.string.isRequired,
  photo: PropTypes.string.isRequired,
  onRemove: PropTypes.func.isRequired,
  className: PropTypes.string,
  t: PropTypes.func.isRequired,
};

QualificationItem.defaultProps = {
  className: '',
};

export default QualificationItem;

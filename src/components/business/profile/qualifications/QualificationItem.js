import PropTypes from 'prop-types';
import LicenceType from 'utils/vars/commons/LicenceType';
import CloseIcon from '@material-ui/icons/Close';
import styled from 'styled-components';

const QualificationItemSC = styled.div`
  display: flex;
  justify-content: space-between;
  margin: ${props => props.theme.space.small} 0;
  padding: ${props => props.theme.space.xsmall};
  background: #fff;
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
`;
const CloseIconSC = styled(CloseIcon)`
  font-size: 14px;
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

const QualificationItem = ({ type, description, onRemove, className, t }) => (
  <QualificationItemSC className={className}>
    {
      type && `${t(type)} - `
    }
    {description}
    <DeleteItemSC
      type="button"
      onClick={onRemove}
    >
      <CloseIconSC />
    </DeleteItemSC>
  </QualificationItemSC>
);

QualificationItem.propTypes = {
  type: PropTypes.oneOf([LicenceType.SAILBOAT, LicenceType.POWERBOAT, LicenceType.BOTH]),
  description: PropTypes.string.isRequired,
  onRemove: PropTypes.func.isRequired,
  className: PropTypes.string,
  t: PropTypes.func.isRequired,
};

QualificationItem.defaultProps = {
  type: undefined,
  className: '',
};

export default QualificationItem;

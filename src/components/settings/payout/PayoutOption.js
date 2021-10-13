import PropTypes from 'prop-types';
import DeleteIcon from '@mui/icons-material/Delete';
import Button from 'components/general/button/Button';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const ContainerSC = styled.div`
  flex: 1;
  display: flex;
  justify-content: space-between;
`;
const DeleteSC = styled(Button)`
  && {
    padding: 0;
    min-width: initial;
  }
`;

const PayoutOption = ({ bankName, onDelete, t }) => (
  <ContainerSC>
    <Typography variant="h5">{bankName}</Typography>
    <DeleteSC onClick={onDelete}>
      <DeleteIcon />
    </DeleteSC>
  </ContainerSC>
);

PayoutOption.propTypes = {
  bankName: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default PayoutOption;

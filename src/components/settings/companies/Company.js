import PropTypes from 'prop-types';
import { DeleteIcon } from 'components/general/icons';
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

const Company = ({ label, onDelete, t }) => (
  <ContainerSC>
    <Typography variant="h5">{label}</Typography>
    <DeleteSC onClick={onDelete}>
      <DeleteIcon />
    </DeleteSC>
  </ContainerSC>
);

Company.propTypes = {
  label: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default Company;

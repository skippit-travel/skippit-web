import PropTypes from 'prop-types';
import Button from 'components/general/button';
import Modal from 'components/layout/modal/Modal';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const ContainerSC = styled.div`
    width: 400px;
    padding: ${props => props.theme.space.external};
    display: flex;
    flex-direction: column;
    gap: ${props => props.theme.space.small};
    ${props => props.$isMobile && `
        width: 100%;
    `}
`;
const ActionsSC = styled.div`
    display: flex;
    justify-content: space-between;
`;

const ConfirmModal = ({ message, confirmLabel, cancelLabel, onConfirm, onCancel }) => {
  return (
    <Modal visible={true}>
      <ContainerSC>
        <Typography variant="h4">{message}</Typography>
        <ActionsSC>
          <Button color="success" variant="contained" onClick={onConfirm}>{confirmLabel}</Button>
          <Button color="error" variant="contained" onClick={onCancel}>{cancelLabel}</Button>
        </ActionsSC>
      </ContainerSC>
    </Modal>
  )
};

ConfirmModal.propTypes = {
  message: PropTypes.string.isRequired,
  confirmLabel: PropTypes.string.isRequired,
  cancelLabel: PropTypes.string.isRequired,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ConfirmModal;
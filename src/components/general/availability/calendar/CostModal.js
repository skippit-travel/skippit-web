import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';
import Button from 'components/general/button';
import Modal from 'components/layout/modal/Modal';
import NumberField from 'components/general/inputs/NumberInput';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const ContainerSC = styled.div`
    width: 500px;
    padding: ${props => props.theme.space.external};
    display: flex;
    flex-direction: column;
    gap: ${props => props.theme.space.small};
    ${props => props.$isMobile && `
        width: 100%;
    `}
`;
const FieldsSC = styled.div`
    display: flex;
    justify-content: space-between;
    gap: ${props => props.theme.space.xsmall};
    ${props => props.$isMobile && `
        flex-direction: column;
    `}
`;
const ActionsSC = styled.div`
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

const CostModal = ({ isOpen, isMobile, handleClose, handleSubmit }) => {
  const [amount, setAmount] = useState('');
  const [discount, setDiscount] = useState('');

  const _handleSubmit = useCallback(() => {
    setAmount('');
    setDiscount('');
    handleSubmit(Number(amount), Number(discount));
  }, [amount, discount, handleSubmit]);

  return (
    <Modal visible={isOpen} handleClose={handleClose}>
      <ContainerSC $isMobile={isMobile}>
        <Typography variant="h5">Enter Cost</Typography>
        <FieldsSC $isMobile={isMobile}>
          <NumberField
            name="amount"
            label="Cost"
            variant="outlined"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />
          <NumberField
            name="discount"
            label="Discount"
            variant="outlined"
            value={discount}
            onChange={e => setDiscount(e.target.value)}
          />
        </FieldsSC>
        <ActionsSC>
          <Button color="error" variant="contained" onClick={handleClose}>Cancel</Button>
          <Button color="primary" variant="contained" onClick={_handleSubmit}>Done</Button>
        </ActionsSC>
      </ContainerSC>
    </Modal>
  );
};

CostModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  isMobile: PropTypes.bool,
  handleClose: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
};

export default CostModal;

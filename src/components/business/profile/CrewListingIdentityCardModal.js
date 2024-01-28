import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import Button from 'components/general/button';
import Modal from 'components/layout/modal/Modal';
import Typography from 'components/general/typography/Typography';
import CrewListingIdentityCardImageField from 'components/business/profile/CrewListingIdentityCardImageField';
import styled from 'styled-components';

const ContainerSC = styled.div`
  padding: ${props => props.theme.space.external};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.small};
`;
const ErrorMessageSC = styled.span`
  color: #d32f2f;
  font-size: 0.75rem;
`;
const ActionsSC = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${props => props.theme.space.small};
`;

const CrewListingIdentityCardModal = ({ isOpen, errors, updateErrors, handleClose, onSubmit }) => {
  const { t } = useI18n();
  const [idFront, setIdFront] = useState();
  const [idBack, setIdBack] = useState();

  const _handleClose = useCallback((event, reason) => {
    if (reason === "backdropClick" || reason === "escapeKeyDown") return;
    handleClose();
  }, [handleClose]);

  const _onSubmit = useCallback(() => {
    onSubmit({
      front: idFront,
      back: idBack
    });
  }, [idFront, idBack, onSubmit]);

  const updateFront = useCallback(file => {
    setIdFront(file);
    updateErrors({
      front: file,
      back: idBack
    });
  }, [idBack, updateErrors]);

  const updateBack = useCallback(file => {
    setIdBack(file);
    updateErrors({
      front: idFront,
      back: file
    });
  }, [idFront, updateErrors]);

  return (
    <Modal visible={isOpen} handleClose={_handleClose}>
      <ContainerSC>
        <Typography variant="h5" sx={{ textAlign: 'center' }}>{t('listing.crew.identity.card.title')}</Typography>
        <CrewListingIdentityCardImageField title={t('listing.crew.identity.card.front')} updateFile={updateFront} />
        {!!errors?.front && <ErrorMessageSC>{t(errors.front)}</ErrorMessageSC>}
        <CrewListingIdentityCardImageField title={t('listing.crew.identity.card.back')} updateFile={updateBack} />
        {!!errors?.back && <ErrorMessageSC>{t(errors.back)}</ErrorMessageSC>}
        <ActionsSC>
          <Button type="button" variant="contained" color="error" onClick={_handleClose}>Cancel</Button>
          <Button type="button" variant="contained" color="primary" onClick={_onSubmit}>Submit</Button>
        </ActionsSC>
      </ContainerSC>
    </Modal>
  );
};

CrewListingIdentityCardModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  errors: PropTypes.object,
  updateErrors: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default CrewListingIdentityCardModal;

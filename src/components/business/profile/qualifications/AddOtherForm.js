import PropTypes from 'prop-types';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Button from 'components/general/button';
import { TextInput } from 'components/general/inputs';
import styled from 'styled-components';

const ContainerSC = styled.div`
  padding: ${props => props.theme.space.xsmall};
  background: #fff;
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
`;
const QualificationButtonsSC = styled.div`
  display: flex;
  justify-content: flex-end;
`;
const TextInputSC = styled(TextInput)`
  margin-bottom:1em;
  display: flex;
  flex-shrink: 0;
  width: 100%;
`;
const CancelSC = styled(Button)`
  margin-right: ${props => props.theme.space.small};
`;

const AddOtherForm = ({ onChange, close, t }) => {
  const [qualification, setQualification] = useState('');

  return (
    <ContainerSC>
      <TextInputSC
        name="qualification"
        placeholder={t('business.listing.profile.licence.add-qualification.field')}
        label={t('business.listing.profile.licence.add-qualification.field')}
        variant="outlined"
        value={qualification}
        onChange={e => setQualification(e.target.value)}
      />
      <QualificationButtonsSC>
        <CancelSC
          type="button"
          color="secondary"
          onClick={close}
        >
          Cancel
        </CancelSC>
        <Button
          type="button"
          color="primary"
          variant="contained"
          disabled={!qualification}
          onClick={() => {
            onChange({ key: uuidv4(), other: qualification });
            close();
          }}
        >
          OK
        </Button>
      </QualificationButtonsSC>
    </ContainerSC>
  );
};

AddOtherForm.propTypes = {
  onChange: PropTypes.func.isRequired,
  close: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default AddOtherForm;

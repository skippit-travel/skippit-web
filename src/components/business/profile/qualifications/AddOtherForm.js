import PropTypes from 'prop-types';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Button from 'components/general/button';
import { SkippitText } from 'components/general/inputs';
import styled from 'styled-components';

const QualificationButtonsSC = styled.div`
  display: flex;
  justify-content: flex-end;
`;
const TextInputSC = styled(SkippitText)`
  margin-bottom:1em;
  display: flex;
  flex-shrink: 0;
  width: 100%;
`;
const CancelSC = styled(Button)`
  margin-right: ${props => props.theme.space.small};
`;

const AddOtherForm = ({ onChange, close, t }) => {
  const [other, setOther] = useState('');

  return (
    <div>
      <TextInputSC
        name="qualification"
        label={t('business.listing.profile.qualification')}
        value={other}
        onChange={e => setOther(e.target.value)}
      />
      <QualificationButtonsSC>
        <CancelSC
          type="button"
          color="secondary"
          onClick={() => {
            setOther('');
            close();
          }}
        >
          Cancel
        </CancelSC>
        <Button
          type="button"
          color="primary"
          variant="contained"
          disabled={!other}
          onClick={() => {
            onChange({ id: uuidv4(), other });
            setOther('');
            close();
          }}
        >
          OK
        </Button>
      </QualificationButtonsSC>
    </div>
  );
};

AddOtherForm.propTypes = {
  onChange: PropTypes.func.isRequired,
  close: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default AddOtherForm;

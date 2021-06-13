import PropTypes from 'prop-types';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Button from 'components/general/button';
import { SelectInput, TextInput } from 'components/general/inputs';
import styled from 'styled-components';

const ContainerSC = styled.div`
  padding: ${props => props.theme.space.xsmall};
  background: #fff;
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
`;
const ButtonsSc = styled.div`
  display: flex;
  justify-content: flex-end;
`;
const SelectFieldSC = styled.div`
  margin-bottom:1em;
  display: flex;
  flex-shrink: 0;
  width: 100%;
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

const AddLicenceForm = ({ options, onChange, close, t }) => {
  const [licence, setLicence] = useState('');
  const [other, setOther] = useState('');
  const optionsLocal = [...options, { id: 'other', code: 'other', description: 'Other' }];
  return (
    <ContainerSC>
      <SelectFieldSC>
        <SelectInput
          name="licences"
          label={t('business.listing.profile.licence.add-licence-form.select')}
          options={optionsLocal}
          labelProp="description"
          valueProp="id"
          value={licence}
          onChange={sel => setLicence(sel.target.value)}
        />
      </SelectFieldSC>
      {
        licence === 'other' && (
          <TextInputSC
            name="other"
            placeholder={t('business.listing.profile.licence.add-licence-form.other')}
            label={t('business.listing.profile.licence.add-licence-form.other')}
            variant="outlined"
            value={other}
            onChange={e => setOther(e.target.value)}
          />
        )
      }
      <ButtonsSc>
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
          disabled={!licence}
          onClick={() => {
            onChange({
              key: uuidv4(),
              licence: licence !== 'other' ? licence : undefined,
              other: licence === 'other' ? other : undefined,
            });
            close();
          }}
        >
          OK
        </Button>
      </ButtonsSc>
    </ContainerSC>
  );
};

AddLicenceForm.propTypes = {
  options: PropTypes.array.isRequired,
  onChange: PropTypes.func.isRequired,
  close: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default AddLicenceForm;

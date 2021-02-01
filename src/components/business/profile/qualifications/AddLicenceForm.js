import PropTypes from 'prop-types';
import { useState } from 'react';
import Button from 'components/general/button';
import { SelectInput } from 'components/general/inputs';
import RadioGroupInput from 'components/general/inputs/RadioGroupInput';
import styled from 'styled-components';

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
const CancelSC = styled(Button)`
  margin-right: ${props => props.theme.space.small};
`;

const AddLicenceForm = ({ options, onChange, close, t }) => {
	const [category, setCategory] = useState('category1');
  const [licence, setLicence] = useState('');
  return (
    <div>
	    <RadioGroupInput
		    value={category}
		    onChange={e => setCategory(e.target.value)}
	    />
      <SelectFieldSC>
        <SelectInput
          name="licences"
          label={t('business.listing.profile.licence')}
          options={options}
          labelProp="descr"
          valueProp="id"
          value={licence}
          onChange={sel => setLicence(sel.target.value)}
        />
      </SelectFieldSC>
      <ButtonsSc>
        <CancelSC
          type="button"
          color="secondary"
          onClick={() => {
            setLicence('');
            close();
          }}
        >
          Cancel
        </CancelSC>
        <Button
          type="button"
          color="primary"
          variant="contained"
          disabled={!licence}
          onClick={() => {
            onChange({ licence });
            setLicence('');
            close();
          }}
        >
          OK
        </Button>
      </ButtonsSc>
    </div>
  );
};

AddLicenceForm.propTypes = {
  options: PropTypes.array.isRequired,
  onChange: PropTypes.func.isRequired,
  close: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default AddLicenceForm;

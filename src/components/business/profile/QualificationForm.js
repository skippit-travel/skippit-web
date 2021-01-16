import PropTypes from 'prop-types';
import { useState } from 'react';
import Button from 'components/general/button';
import { SelectInput } from 'components/general/inputs';
import styled from 'styled-components';

const QualificationFormSC = styled.div`

`;

const QualificationButtonsSC = styled.div`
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

const QualificationForm = ({ options, onChange, t }) => {
  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState('');

  return (
    <QualificationFormSC>
      {
        editing && (
          <SelectFieldSC>
            <SelectInput
              name="licences"
              label={t('business.listing.profile.licence')}
              options={options}
              labelProp="descr"
              valueProp="id"
              value={selected}
              onChange={sel => setSelected(sel.target.value)}
            />
          </SelectFieldSC>
        )
      }
      <QualificationButtonsSC>
        {
          !editing && (
            <Button
              type="button"
              onClick={() => setEditing(true)}
            >
              Add
            </Button>
          )
        }
        {
          editing && (
            <>
              <CancelSC
                type="button"
                color="secondary"
                onClick={() => {
                  setSelected('');
                  setEditing(false);
                }}
              >
                Cancel
              </CancelSC>
              <Button
                type="button"
                color="primary"
                variant="contained"
                disabled={!selected}
                onClick={() => {
                  onChange(selected);
                  setSelected('');
                  setEditing(false);
                }}
              >
                OK
              </Button>
            </>
          )
        }
      </QualificationButtonsSC>
    </QualificationFormSC>
  );
};

QualificationForm.propTypes = {
  options: PropTypes.array.isRequired,
  onChange: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default QualificationForm;

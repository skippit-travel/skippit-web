import PropTypes from 'prop-types';
import { useRef, useState, useEffect } from 'react';
import styled from 'styled-components';

const CellSC = styled.div`
  display: flex;
  align-items: center;
`;
const InputSC = styled.input`
  padding: ${props => props.theme.space.xxxsmall};
`;

const TableCellInput = ({ cellInfo, onBlur }) => {
  const inputRef = useRef(null);
  const [value, setValue] = useState(cellInfo.value);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setValue(state => (state !== cellInfo.value ? cellInfo.value || '' : state));
  }, [cellInfo.value]);

  useEffect(() => {
    if (editing) inputRef.current.focus();
  }, [inputRef, editing]);

  function onBlurLocal() {
    setEditing(false);
    onBlur(value);
  }

  if (editing) {
    return (
      <InputSC
        ref={inputRef}
        value={value}
        onChange={e => setValue(e.currentTarget.value)}
        onBlur={onBlurLocal}
        style={{
          width: '100%',
          height: '100%',
          border: '1px solid rgba(0,0,0,0.1)',
        }}
      />
    );
  }

  return (
    <CellSC
      role="button"
      tabIndex="0"
      onClick={() => setEditing(true)}
      onKeyDown={() => setEditing(true)}
      style={{ width: '100%', height: '100%', minHeight: '18px' }}
    >
      {value}
    </CellSC>
  );
};

TableCellInput.propTypes = {
  cellInfo: PropTypes.object.isRequired,
  onBlur: PropTypes.func.isRequired,
};

export default TableCellInput;

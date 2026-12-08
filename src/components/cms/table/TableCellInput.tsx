import { useRef, useState, useEffect } from 'react';
import styles from 'components/cms/table/TableCellInput.module.scss';

type Props = {
  cellInfo: any,
  onBlur: (value: any) => void,
};

const TableCellInput = ({ cellInfo, onBlur }: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState<any>(cellInfo.value);
  const [editing, setEditing] = useState<boolean>(false);

  useEffect(() => {
    setValue((state: any) => (state !== cellInfo.value ? cellInfo.value || '' : state));
  }, [cellInfo.value]);

  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [inputRef, editing]);

  function onBlurLocal() {
    setEditing(false);
    onBlur(value);
  }

  if (editing) {
    return (
      <input
        ref={inputRef}
        value={value}
        onChange={e => setValue(e.currentTarget.value)}
        onBlur={onBlurLocal}
        className={styles.input}
      />
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setEditing(true)}
      onKeyDown={() => setEditing(true)}
      className={styles.cell}
    >
      {value}
    </div>
  );
};

export default TableCellInput;

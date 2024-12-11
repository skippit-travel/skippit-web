import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import CancelIcon from '@mui/icons-material/Close';
import { GridRenderEditCellParams, useGridApiContext } from '@mui/x-data-grid';
import styles from 'components/cms/table/TranslationEditComponent.module.css';

const TranslationEditComponent = ({ id, value, field, hasFocus }: Readonly<GridRenderEditCellParams>) => {
  const apiRef = useGridApiContext();
  const [name, setName] = useState(value);
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = () => {
    apiRef.current.setEditCellValue({ id, field, value: name });
    setIsOpen(false);
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} className={styles.cellButton}>{value}</button>
      <Dialog open={isOpen}>
        <button type="button" onClick={() => setIsOpen(false)}><CancelIcon /></button>
        <input name="name" type="text" value={name} onChange={e => setName(e.target.value)} />
        <button type="button" onClick={handleChange}>Ok</button>
      </Dialog>
    </>
  );
};

export default TranslationEditComponent;

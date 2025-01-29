import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import { useActionState, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import CancelIcon from '@mui/icons-material/Close';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import TextInput from 'components/general/inputs/TextInput';
import TranslationDef from 'utils/shapes/general/TranslationDef';
import { GridEditInputCell, GridRenderEditCellParams, useGridApiContext } from '@mui/x-data-grid';
import styles from 'components/cms/table/TranslationEditComponent.module.css';

function getTranslationsFromForm(queryData: FormData): TranslationDef {
  return {
    textEN: String(queryData.get('textEN')),
    textEL: String(queryData.get('textEL')),
    textDE: String(queryData.get('textDE')),
    textHR: String(queryData.get('textHR')),
    textIT: String(queryData.get('textIT')),
    textSI: String(queryData.get('textSI')),
    textRU: String(queryData.get('textRU')),
    textCZ: String(queryData.get('textCZ')),
    textFR: String(queryData.get('textFR')),
    textPL: String(queryData.get('textPL')),
    textSK: String(queryData.get('textSK')),
    textNL: String(queryData.get('textNL')),
    textES: String(queryData.get('textES')),
  };
}

const TranslationEditComponent = (props: Readonly<GridRenderEditCellParams>) => {
  const { id, field, row } = props;
  const apiRef = useGridApiContext();
  const [isOpen, setIsOpen] = useState(false);
  const [data, formAction] = useActionState<TranslationDef, FormData>(handleSubmit, row[field]);
  const handleCancel = () => {
    setIsOpen(false);
  };

  console.log(data, row[field]);

  async function handleSubmit(prevState: TranslationDef, queryData: FormData): Promise<TranslationDef> {
    setIsOpen(false);
    const newState = getTranslationsFromForm(queryData);
    apiRef.current.setEditCellValue({ id, field, value: newState });
    return newState;
  }

  return (
    <>
      <GridEditInputCell {...props} value={data.textEN} onClick={() => setIsOpen(true)} className={styles.input} />
      <Dialog open={isOpen} className={styles.dialog}>
        <form action={formAction}>
          <div className={styles.dialogHeader}>
            <DialogTitle>Edit Translations</DialogTitle>
            <IconButton type="button" aria-label="cancel" onClick={handleCancel}>
              <CancelIcon />
            </IconButton>
          </div>
          <DialogContent className={styles.dialogContent}>
            <TextInput name="textEN" label="Text EN" defaultValue={data?.textEN} autoFocus={true} />
            <TextInput name="textEL" label="Text EL" defaultValue={data?.textEL} />
            <TextInput name="textDE" label="Text DE" defaultValue={data?.textDE} />
            <TextInput name="textHR" label="Text HR" defaultValue={data?.textHR} />
            <TextInput name="textIT" label="Text IT" defaultValue={data?.textIT} />
            <TextInput name="textSI" label="Text SI" defaultValue={data?.textSI} />
            <TextInput name="textRU" label="Text RU" defaultValue={data?.textRU} />
            <TextInput name="textCZ" label="Text CZ" defaultValue={data?.textCZ} />
            <TextInput name="textFR" label="Text FR" defaultValue={data?.textFR} />
            <TextInput name="textPL" label="Text PL" defaultValue={data?.textPL} />
            <TextInput name="textSK" label="Text SK" defaultValue={data?.textSK} />
            <TextInput name="textNL" label="Text NL" defaultValue={data?.textNL} />
            <TextInput name="textES" label="Text ES" defaultValue={data?.textES} />
          </DialogContent>
          <DialogActions>
            <Button type="submit">Ok</Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default TranslationEditComponent;

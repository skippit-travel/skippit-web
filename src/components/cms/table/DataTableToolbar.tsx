import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { GridRowModes, GridRowModesModel, GridSlotProps, GridToolbarContainer, GridToolbarQuickFilter, useGridApiContext } from '@mui/x-data-grid';
import styles from 'components/cms/table/DataTableToolbar.module.scss';

declare module '@mui/x-data-grid' {
  interface ToolbarPropsOverrides {
    emptyRow: any;
    setRowModesModel: (
      newModel: (oldModel: GridRowModesModel) => GridRowModesModel,
    ) => void;
  }
}

function DataTableToolbar({ emptyRow, setRowModesModel }: GridSlotProps['toolbar']) {
  const apiRef = useGridApiContext();
  const handleClick = () => {
    const id = crypto.randomUUID();
    apiRef.current.setRows([{ ...emptyRow, id, isNew: true }, ...apiRef.current.getRowModels().values()]);
    setRowModesModel((oldModel) => ({
      ...oldModel,
      [id]: { mode: GridRowModes.Edit },
    }));
  };

  return (
    <GridToolbarContainer className={styles.container}>
      <Button color="primary" startIcon={<AddIcon />} onClick={handleClick}>Add record</Button>
      <GridToolbarQuickFilter className={styles.quickSearch} />
    </GridToolbarContainer>
  );
}

export default DataTableToolbar;
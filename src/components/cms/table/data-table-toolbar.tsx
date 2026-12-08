import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import {
  GridRowModes,
  GridRowModesModel,
  GridSlotProps,
  GridToolbarContainer,
  GridToolbarQuickFilter,
  GridValidRowModel,
  useGridApiContext,
} from '@mui/x-data-grid';
import styles from 'components/cms/table/data-table-toolbar.module.scss';

export type ToolbarAction = { label: string; onClick: () => void };

declare module '@mui/x-data-grid' {
  interface ToolbarPropsOverrides {
    emptyRow?: Partial<GridValidRowModel>;
    actions?: ToolbarAction[];
    setRowModesModel: (
      newModel: (oldModel: GridRowModesModel) => GridRowModesModel,
    ) => void;
  }
}

function DataTableToolbar({ emptyRow, actions, setRowModesModel }: GridSlotProps['toolbar']) {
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
      {emptyRow && <Button color="primary" startIcon={<AddIcon />} onClick={handleClick}>Add record</Button>}
      {actions?.map(action => (
        <Button key={action.label} color="primary" variant="contained" onClick={action.onClick}>
          {action.label}
        </Button>
      ))}
      <GridToolbarQuickFilter className={styles.quickSearch} />
    </GridToolbarContainer>
  );
}

export default DataTableToolbar;
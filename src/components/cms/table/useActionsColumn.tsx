import { Dispatch, SetStateAction } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import { GridActionsCellItem, type GridColDef, GridRowId, GridRowModes, GridRowModesModel, useGridApiRef } from '@mui/x-data-grid';

type Props = {
  apiRef: ReturnType<typeof useGridApiRef>,
  columns: GridColDef[],
  rowModesModel: GridRowModesModel,
  onDeleteRow?: (id: GridRowId) => Promise<void>,
  setRowModesModel: Dispatch<SetStateAction<GridRowModesModel>>,
  showActionsColumn: boolean
}

type ReturnProps = {
  columns: GridColDef[],
}

export default function useActionsColumn({ apiRef, columns, rowModesModel, onDeleteRow, setRowModesModel, showActionsColumn }: Props): ReturnProps {

  const handleEditClick = (id: GridRowId) => () => {
    setRowModesModel(oldModel => ({ ...oldModel, [id]: { mode: GridRowModes.Edit } }));
  };

  const handleSaveClick = (id: GridRowId) => async () => {
    setRowModesModel(oldModel => ({ ...oldModel, [id]: { mode: GridRowModes.View } }));
  };

  const handleDeleteClick = (id: GridRowId) => () => {
    onDeleteRow?.(id);
  };

  const handleCancelClick = (id: GridRowId) => () => {
    if (apiRef.current.getRow(id)?.isNew) {
      apiRef.current.updateRows([{ id, _action: 'delete' }]);
    }
    setRowModesModel(oldModel => ({ ...oldModel, [id]: { mode: GridRowModes.View, ignoreModifications: true } }));
  };

  const columnsWithActions: GridColDef[] = [...columns];
  if (showActionsColumn) {
    columnsWithActions.push({
      field: 'empty',
      headerName: '',
      flex: 1,
      sortable: false,
      resizable: false,
      disableReorder: true,
      disableColumnMenu: true,
    });
    columnsWithActions.push({
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 150,
      cellClassName: 'actions',

      getActions: ({ id }) => {
        const isInEditMode = rowModesModel[id]?.mode === GridRowModes.Edit;
        if (isInEditMode) {
          return [
            <GridActionsCellItem
              key="1"
              label="Save"
              icon={<SaveIcon />}
              onClick={handleSaveClick(id)}
              sx={{ color: 'primary.main' }}
            />,
            <GridActionsCellItem
              key="2"
              label="Cancel"
              icon={<CancelIcon />}
              onClick={handleCancelClick(id)}
              color="inherit"
              className="textPrimary"
            />,
          ];
        }
        return [
          <GridActionsCellItem
            key="1"
            label="Edit"
            icon={<EditIcon />}
            onClick={handleEditClick(id)}
            color="inherit"
            className="textPrimary"
          />,
          <GridActionsCellItem
            key="2"
            label="Delete"
            icon={<DeleteIcon />}
            onClick={handleDeleteClick(id)}
            color="inherit"
          />,
        ];
      }
    });
  }

  return {
    columns: columnsWithActions,
  };
}
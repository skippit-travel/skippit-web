import React, { useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import { GridActionsCellItem, type GridColDef, GridRowId, GridRowModes, GridRowModesModel } from '@mui/x-data-grid';

type Props = {
  data: any[],
  columns: GridColDef[],
  showActionsColumn: boolean,
  updateData?: React.Dispatch<React.SetStateAction<any>>
}

type ReturnProps = {
  columns: GridColDef[],
  rowModesModel: GridRowModesModel,
}

export default function useActionsColumn({ showActionsColumn, columns, data, updateData }: Props): ReturnProps {
  const [rowModesModel, setRowModesModel] = useState<GridRowModesModel>({});

  const handleEditClick = (id: GridRowId) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.Edit } });
  };

  const handleSaveClick = (id: GridRowId) => () => {
    setRowModesModel({ ...rowModesModel, [id]: { mode: GridRowModes.View } });
  };

  const handleDeleteClick = (id: GridRowId) => () => {
    updateData?.((state: any[]) => state.filter((row) => row.id !== id));
  };

  const handleCancelClick = (id: GridRowId) => () => {
    setRowModesModel({
      ...rowModesModel,
      [id]: { mode: GridRowModes.View, ignoreModifications: true },
    });

    const editedRow = data.find((row) => row.id === id);
    if (editedRow!.isNew) {
      updateData?.((state: any[]) => state.filter((row) => row.id !== id));
    }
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
    rowModesModel,
  };
}
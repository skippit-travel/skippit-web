import { Dispatch, SetStateAction } from 'react';
import useActionsColumn from 'components/cms/table/useActionsColumn';
import { DataGrid, GridToolbar, GridColDef, GridRowModel, GridEditMode } from '@mui/x-data-grid';

const INITIAL_STATE = {
  pagination: {
    paginationModel: {
      pageSize: 15,
    },
  },
};

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20];

const DataTable = ({
  rows,
  columns,
  initialState = INITIAL_STATE,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  processRowUpdate,
  editMode,
  updateData,
  showActionsColumn = false
}: {
  rows: any[],
  columns: GridColDef<(typeof rows)[number]>[],
  initialState?: any,
  pageSizeOptions?: number[],
  processRowUpdate?: (newRow: GridRowModel, oldRow: GridRowModel) => GridRowModel,
  editMode?: GridEditMode,
  updateData?: Dispatch<SetStateAction<any>>,
  showActionsColumn?: boolean,
}) => {
  const { columns: _columns, rowModesModel } = useActionsColumn({ showActionsColumn, columns, data: rows, updateData });
  return (
    <DataGrid
      rows={rows}
      columns={_columns}
      initialState={initialState}
      pageSizeOptions={pageSizeOptions}
      checkboxSelection
      disableColumnFilter
      disableColumnSelector
      disableDensitySelector
      disableRowSelectionOnClick
      processRowUpdate={processRowUpdate}
      onProcessRowUpdateError={error => console.error(error)}
      slots={{ toolbar: GridToolbar }}
      slotProps={{
        toolbar: {
          showQuickFilter: true,
          printOptions: { disableToolbarButton: true },
          csvOptions: { disableToolbarButton: true },
        },
      }}
      editMode={editMode}
      rowModesModel={rowModesModel}
    />
  );
};

export default DataTable;

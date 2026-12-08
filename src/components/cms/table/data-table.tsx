import { useState } from 'react';
import type { ToolbarAction } from 'components/cms/table/data-table-toolbar';
import useActionsColumn from 'hooks/cms/use-actions-column';
import DataTableToolbar from 'components/cms/table/data-table-toolbar';
import {
  DataGrid,
  GridColDef,
  GridEditMode,
  GridInitialState,
  GridRowId,
  GridRowModesModel,
  GridValidRowModel,
  useGridApiRef,
} from '@mui/x-data-grid';

const INITIAL_STATE = {
  pagination: {
    paginationModel: {
      pageSize: 15,
    },
  },
};

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20];

const DataTable = <R extends GridValidRowModel>({
  rows,
  columns,
  initialState,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  processRowUpdate,
  onProcessRowUpdateError,
  editMode,
  onDeleteRow,
  emptyRow,
  actions,
  showActionsColumn = false,
  showCheckboxSelection = false,
}: {
  rows: R[];
  columns: GridColDef<R>[];
  initialState?: GridInitialState;
  pageSizeOptions?: number[];
  processRowUpdate?: (newRow: R, oldRow: R) => R | Promise<R>;
  onProcessRowUpdateError?: (error: unknown) => void;
  editMode?: GridEditMode;
  onDeleteRow?: (id: GridRowId) => Promise<void>;
  emptyRow?: GridValidRowModel;
  actions?: ToolbarAction[];
  showActionsColumn?: boolean;
  showCheckboxSelection?: boolean;
}) => {
  const apiRef = useGridApiRef();
  const [rowModesModel, setRowModesModel] = useState<GridRowModesModel>({});
  const { columns: _columns } = useActionsColumn({ apiRef, columns, rowModesModel, onDeleteRow, setRowModesModel, showActionsColumn });
  return (
    <DataGrid
      apiRef={apiRef}
      rows={rows}
      columns={_columns}
      initialState={{ ...INITIAL_STATE, ...initialState }}
      pageSizeOptions={pageSizeOptions}
      checkboxSelection={showCheckboxSelection}
      disableColumnFilter
      disableColumnSelector
      disableDensitySelector
      disableRowSelectionOnClick
      processRowUpdate={processRowUpdate}
      onProcessRowUpdateError={onProcessRowUpdateError}
      slots={{ toolbar: DataTableToolbar }}
      slotProps={{
        toolbar: {
          emptyRow,
          actions,
          setRowModesModel,
        },
      }}
      editMode={editMode}
      rowModesModel={rowModesModel}
      onRowModesModelChange={setRowModesModel}
    />
  );
};

export default DataTable;

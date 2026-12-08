import { useState } from 'react';
import type { ToolbarAction } from 'components/cms/table/DataTableToolbar';
import useActionsColumn from 'components/cms/table/useActionsColumn';
import DataTableToolbar from 'components/cms/table/DataTableToolbar';
import { DataGrid, GridColDef, GridRowModel, GridEditMode, GridRowId, useGridApiRef, GridRowModesModel } from '@mui/x-data-grid';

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
  initialState,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  processRowUpdate,
  editMode,
  onDeleteRow,
  emptyRow,
  actions,
  showActionsColumn = false,
  showCheckboxSelection = false,
}: {
  rows: any[];
  columns: GridColDef<(typeof rows)[number]>[];
  initialState?: any;
  pageSizeOptions?: number[];
  processRowUpdate?: (newRow: GridRowModel, oldRow: GridRowModel) => GridRowModel | Promise<GridRowModel>;
  editMode?: GridEditMode;
  onDeleteRow?: (id: GridRowId) => Promise<void>;
  emptyRow?: any;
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
      initialState={{ ...INITIAL_STATE, ...(initialState ?? {}) }}
      pageSizeOptions={pageSizeOptions}
      checkboxSelection={showCheckboxSelection}
      disableColumnFilter
      disableColumnSelector
      disableDensitySelector
      disableRowSelectionOnClick
      processRowUpdate={processRowUpdate}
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
    />
  );
};

export default DataTable;

import { ReactNode } from 'react';
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  type ColumnHelper,
  type RowData,
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
} from '@tanstack/react-table';
import useI18n from 'i18n/use-i18n';
import { controlClass } from 'components/general/inputs/control-class';
import { iconButtonClass } from 'components/general/button/button-class';

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text, datetime: sortFn_datetime },
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});

export const createColumns = <R extends RowData>() => createColumnHelper<typeof features, R>();
export type Columns<R extends RowData> = ReturnType<ColumnHelper<typeof features, R>['columns']>;

const PAGE_SIZE = 15;
const pageButtonClass = `${iconButtonClass} text-ink hover:bg-tint disabled:cursor-default disabled:text-line disabled:hover:bg-transparent`;

type Props<R extends RowData> = {
  rows: R[];
  columns: Columns<R>;
  sortBy?: string;
  toolbar?: ReactNode;
};

const DataTable = <R extends RowData>({ rows, columns, sortBy = 'id', toolbar }: Props<R>) => {
  const { t } = useI18n();
  const table = useTable({
    features,
    columns,
    data: rows,
    globalFilterFn: 'includesString',
    initialState: {
      sorting: [{ id: sortBy, desc: false }],
      pagination: { pageIndex: 0, pageSize: PAGE_SIZE },
    },
  });
  const { pageIndex, pageSize } = table.state.pagination;
  const total = table.getFilteredRowModel().rows.length;
  const pageRows = table.getRowModel().rows;
  const from = total ? pageIndex * pageSize + 1 : 0;
  const to = Math.min((pageIndex + 1) * pageSize, total);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-3">{toolbar}</div>
        <label className="relative flex sm:ml-auto sm:w-72">
          <span className="sr-only">{t('DataTable.search')}</span>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={String(table.state.globalFilter ?? '')}
            onChange={event => table.setGlobalFilter(event.target.value)}
            placeholder={t('DataTable.search')}
            className={`${controlClass()} h-11 pl-10`}
          />
        </label>
      </div>
      <div className="relative overflow-x-auto rounded-panel border border-line">
        <table className="w-full border-collapse font-sans text-[15px]">
          <thead className="bg-tint">
            {table.getHeaderGroups().map(group => (
              <tr key={group.id}>
                {group.headers.map(header => {
                  const sorted = header.column.getIsSorted();
                  const content = <table.FlexRender header={header} />;
                  return (
                    <th
                      key={header.id}
                      aria-sort={sorted ? (sorted === 'asc' ? 'ascending' : 'descending') : undefined}
                      className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap text-ink"
                    >
                      {header.column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-sans text-sm font-semibold text-ink"
                        >
                          {content}
                          {sorted === 'asc' && <ArrowUp className="size-3.5" aria-hidden />}
                          {sorted === 'desc' && <ArrowDown className="size-3.5" aria-hidden />}
                        </button>
                      ) : content}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {pageRows.map(row => (
              <tr key={row.id} className="border-t border-line">
                {row.getAllCells().map(cell => (
                  <td key={cell.id} className="px-4 py-2.5 align-middle text-body">
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
            {!pageRows.length && (
              <tr className="border-t border-line">
                <td colSpan={table.getAllLeafColumns().length} className="px-4 py-10 text-center text-muted">
                  {t('DataTable.empty')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-end gap-2 text-sm text-muted">
        <span className="mr-2">{t('DataTable.range', { from, to, total })}</span>
        <button type="button" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} aria-label={t('DataTable.previous')} className={pageButtonClass}>
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <button type="button" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} aria-label={t('DataTable.next')} className={pageButtonClass}>
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
};

export default DataTable;

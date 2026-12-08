import { GridRenderEditCellParams } from '@mui/x-data-grid';
import TranslationDef from 'utils/shapes/general/translation-def';
import TranslationEditComponent from 'components/cms/table/translation-edit-component';

type TranslatedRow = { nameTranslations?: TranslationDef };

type Props = {
  field?: string;
  headerName?: string;
  width?: number;
  editable?: boolean;
};

const DEFAULT_PROPS: Props = { field: 'nameTranslations', headerName: 'Name', width: 400, editable: true };

export function getTranslationColumn({
  field = 'nameTranslations',
  headerName = 'Name',
  width = 400,
  editable = true,
}: Props = DEFAULT_PROPS) {
  return {
    field,
    headerName,
    width,
    editable,
    valueGetter: (value?: TranslationDef) => value?.textEN,
    valueSetter: <R extends TranslatedRow>(value: string | Partial<TranslationDef> | undefined, row: R) => {
      if (typeof value === 'string') {
        return {
          ...row,
          nameTranslations: {
            ...row.nameTranslations,
            textEN: value,
          },
        };
      } else if (typeof value === 'object') {
        return {
          ...row,
          nameTranslations: {
            ...row.nameTranslations,
            ...value,
          },
        };
      }
      return {
        ...row,
        nameTranslations: {
          ...row.nameTranslations,
          textEN: '',
        },
      };
    },
    renderEditCell: (params: GridRenderEditCellParams) => <TranslationEditComponent {...params} field="nameTranslations" />,
  };
}

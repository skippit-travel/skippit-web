import ReactTable from 'react-table-6';
import Button from 'components/general/button';
import 'react-table-6/react-table.css';
import styles from 'components/cms/table/CmsTable.module.scss';

type Props = {
  data: any[];
  columns: any[];
  actions?: any[];
  tableClassName?: string;
  filterable?: boolean;
};

const CmsTable = ({ data, columns, actions, tableClassName = '', filterable = false }: Props) => {
  return (
    <div className={styles.cmsTable}>
      {
        actions && (
          <div className={styles.actions}>
            {
              actions.map((action: any) => (
                <Button
                  key={action.label}
                  color="primary"
                  variant="contained"
                  onClick={action.onClick}
                >
                  {action.label}
                </Button>
              ))
            }
          </div>
        )
      }
      <ReactTable
        data={data}
        columns={columns}
        defaultPageSize={10}
        pageSizeOptions={[5, 10, 15, 20, 25, 50, 100]}
        filterable={filterable}
        className={tableClassName}
      />
    </div>
  );
};

export default CmsTable;

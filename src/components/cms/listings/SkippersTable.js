import Link from 'next/link';
import PropTypes from 'prop-types';
import ROUTES from 'utils/vars/routes';
import Status from 'utils/vars/commons/Status';
import CmsTable from 'components/cms/table/CmsTable';
import Button from 'components/general/button/Button';
import styles from 'components/cms/listings/SkippersTable.module.scss';

function doFilter(filter, row) {
  return row[filter.id]?.toLowerCase()?.includes(filter.value.toLowerCase());
}

const SkippersTable = ({ profiles, onStatus }) => {
  const renderId = cellInfo => (
    <Link href={`${ROUTES.ADMIN_LISTINGS_SKIPPERS}/${cellInfo.original.id}`} className={styles.id}>
      {cellInfo.original.id}
    </Link>
  )
  const renderTypes = cellInfo => (
    <div>
      { cellInfo.original.types?.join(', ') }
    </div>
  );
  const renderActions = cellInfo => (
    <>
      {
        cellInfo.original.status !== Status.ACTIVE && (
          <Button
            type="button"
            color="primary"
            variant="contained"
            onClick={() => onStatus(cellInfo.original.id, Status.ACTIVE)}
          >
            ACTIVE
          </Button>
        )
      }
      {
        cellInfo.original.status !== Status.DRAFT && (
          <Button
            type="button"
            color="primary"
            variant="contained"
            onClick={() => onStatus(cellInfo.original.id, Status.DRAFT)}
          >
            DRAFT
          </Button>
        )
      }
      {
        cellInfo.original.status !== Status.PENDING && (
          <Button
            type="button"
            color="primary"
            variant="contained"
            onClick={() => onStatus(cellInfo.original.id, Status.PENDING)}
          >
            PENDING
          </Button>
        )
      }
    </>
  );

  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
      Cell: renderId,
      width: 70,
      style: { justifyContent: 'center' },
    },
    {
      Header: 'Name',
      accessor: 'name',
      filterMethod: doFilter,
    },
    {
      Header: 'Email',
      accessor: 'email',
      filterMethod: doFilter,
    },
    {
      Header: 'Types',
      accessor: 'types',
      Cell: renderTypes,
      width: 300,
      Filter: () => null,
    },
    {
      Header: 'Status',
      accessor: 'status',
      width: 150,
      style: { justifyContent: 'center' },
      filterMethod: doFilter,
    },
    {
      Header: 'Actions',
      accessor: 'actions',
      Cell: renderActions,
      width: 300,
      style: { justifyContent: 'space-evenly' },
      Filter: () => null,
    },
  ];

  return (
    <CmsTable
      filterable
      data={profiles}
      columns={columns}
      tableClassName="-striped -highlight"
    />
  );
};

SkippersTable.propTypes = {
  profiles: PropTypes.array.isRequired,
  onStatus: PropTypes.func.isRequired,
};

export default SkippersTable;

import PropTypes from 'prop-types';
import Status from 'utils/vars/commons/Status';
import Button from 'components/general/button/Button';
import CmsTable from 'components/cms/table/CmsTable';

function doFilter(filter, row) {
  return row[filter.id]?.toLowerCase()?.startsWith(filter.value.toLowerCase());
}

const ProfilesTable = ({ profiles, onStatus }) => {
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

ProfilesTable.propTypes = {
  profiles: PropTypes.array.isRequired,
  onStatus: PropTypes.func.isRequired,
};

export default ProfilesTable;

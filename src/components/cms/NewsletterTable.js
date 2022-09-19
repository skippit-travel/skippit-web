import PropTypes from 'prop-types';
import { format } from 'utils/date';
import CmsTable from 'components/cms/table/CmsTable';

function doFilter(filter, row) {
  return row[filter.id].toLowerCase().startsWith(filter.value.toLowerCase());
}

const renderAccountType = cellInfo => (
  <div>
    {
      cellInfo.original.accountTypes
        ?.sort((t1, t2) => {
          if (t1 < t2) return -1;
          if (t1 > t2) return 1;
          return 0;
        })
        .join(', ')
    }
  </div>
);
const renderInsertedAt = cellInfo => (
  <div>
    {
      format(new Date(cellInfo.original.insertedAt), 'dd MMM yyyy, HH:mm')
    }
  </div>
);


const ProfilesTable = ({ data }) => {

  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
      width: 70,
      style: { justifyContent: 'center' },
    },
    {
      Header: 'Email',
      accessor: 'email',
      filterMethod: doFilter,
    },
    {
      Header: 'Account Types',
      accessor: 'accountTypes',
      Cell: renderAccountType,
      width: 300,
      style: { justifyContent: 'space-evenly' },
      Filter: () => null,
    },
    {
      Header: 'Newsletter Type',
      accessor: 'type',
      width: 300,
      style: { justifyContent: 'space-evenly' },
      Filter: () => null,
    },
    {
      Header: 'Inserted at',
      accessor: 'insertedAt',
      Cell: renderInsertedAt,
      width: 300,
      style: { justifyContent: 'space-evenly' },
      Filter: () => null,
    }
  ];

  return (
    <CmsTable
      filterable
      data={data}
      columns={columns}
      tableClassName="-striped -highlight"
    />
  );
};

ProfilesTable.propTypes = {
  data: PropTypes.array.isRequired,
};

export default ProfilesTable;

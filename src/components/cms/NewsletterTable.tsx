import { format } from 'utils/date';
import CmsTable from 'components/cms/table/CmsTable';
import NewsletterDef from 'utils/shapes/general/NewsletterDef';

function doFilter(filter: any, row: any) {
  return row[filter.id].toLowerCase().startsWith(filter.value.toLowerCase());
}

const renderAccountType = (cellInfo: any) => (
  <div>
    {
      cellInfo.original.accountTypes
        ?.sort((t1: any, t2: any) => {
          if (t1 < t2) return -1;
          if (t1 > t2) return 1;
          return 0;
        })
        .join(', ')
    }
  </div>
);
const renderInsertedAt = (cellInfo: any) => (
  <div>
    {
      format(new Date(cellInfo.original.insertedAt), 'dd MMM yyyy, HH:mm')
    }
  </div>
);


const ProfilesTable = ({ data }: { data: NewsletterDef[] }) => {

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

export default ProfilesTable;

import PropTypes from 'prop-types';
import Button from 'components/general/button';
import ReactTable from 'react-table-6';
import styled from 'styled-components';
import 'react-table-6/react-table.css';

const CmsTableSC = styled.div`
  .rt-td {
    min-height: 42px;
    display: flex;
    align-items: center;
  }
`;
const ActionsSC = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${props => props.theme.space.xxsmall};
  margin-bottom: ${props => props.theme.space.xsmall};
`;

const CmsTable = ({ data, columns, actions, tableClassName, filterable }) => {
  return (
    <CmsTableSC className="cms-table">
      {
        actions && (
          <ActionsSC>
            {
              actions.map(action => (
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
          </ActionsSC>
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
    </CmsTableSC>
  );
};

CmsTable.propTypes = {
  data: PropTypes.array.isRequired,
  columns: PropTypes.array.isRequired,
  actions: PropTypes.array,
  filterable: PropTypes.bool,
  tableClassName: PropTypes.string,
};

CmsTable.defaultProps = {
  actions: undefined,
  filterable: false,
  tableClassName: '',
};

export default CmsTable;

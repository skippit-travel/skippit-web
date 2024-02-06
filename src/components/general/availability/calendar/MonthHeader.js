import PropTypes from 'prop-types';
import { addDays, format, startOfWeek } from 'utils/date';
import useWindowSize from 'hooks/general/useWindowSize';
import styled from 'styled-components';

const TitlesSC = styled.div`
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid #eee;
`;
const DaySC = styled.div`
    height: 40px;
    padding: 10px;
    flex-grow: 1;
    flex-basis: 0;
    max-width: 100%;
    text-align: center;
`;

const MonthHeader = ({ isMobile }) => {
  const currentMonth = new Date();
  let startDate = startOfWeek(currentMonth);
  const { screen } = useWindowSize();
  const dateFormat = isMobile ? "EEEEEE" : "EEEE";

  const titles = [];
  for (let i = 0; i < 7; i++) {
    titles.push({ key: i, label: format(addDays(startDate, i), dateFormat) })
  }

  return (
    <TitlesSC>
      {
        titles.map(day => (
          <DaySC key={day.key}>{day.label}</DaySC>
        ))
      }
    </TitlesSC>
  )
};

MonthHeader.propTypes = {
  isMobile: PropTypes.bool
};

export default MonthHeader;
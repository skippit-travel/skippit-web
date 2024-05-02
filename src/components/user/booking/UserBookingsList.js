import PropTypes from 'prop-types';
import UserBookingTeaser from 'components/user/booking/UserBookingTeaser';
import styled from 'styled-components';

const ContainerSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xsmall};
`;

const UserBookingsList = ({ data = [] }) => (
  <ContainerSC>
    {
      data.map(item => (
        <UserBookingTeaser
          key={item.id}
          id={item.id}
          crew={item.crew.name}
          guests={item.guests}
          amount={item.total ? item.total / 100 : 0}
          bookStatus={item.bookStatus}
          paymentStatus={item.paymentStatus}
        />
      ))
    }
  </ContainerSC>
);

UserBookingsList.propTypes = {
  data: PropTypes.array.isRequired,
};

export default UserBookingsList;
import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import UserBookingTeaser from 'components/user/booking/UserBookingTeaser';
import { NoResultsSC , NoResultTextSC } from 'components/public/search/search-styled';
import styled from 'styled-components';

const ContainerSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xsmall};
`;

const UserBookingsList = ({ data = [] }) => {
  const { t } = useI18n();
  return (
    <ContainerSC>
      {
        data.length === 0 && (
          <NoResultsSC>
            <NoResultTextSC>
              {t('BusinessBookingsList.empty')}
            </NoResultTextSC>
          </NoResultsSC>
        )
      }
      {
        !!data.length && data.map(item => (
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
}

UserBookingsList.propTypes = {
  data: PropTypes.array.isRequired,
};

export default UserBookingsList;
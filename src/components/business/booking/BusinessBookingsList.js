import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useCallback } from 'react';
import Button from 'components/general/button/Button';
import showConfirmationModal from 'components/layout/modal/showConfirmationModal';
import BusinessBookingTeaser from 'components/business/booking/BusinessBookingTeaser';
import { NoResultsSC, NoResultTextSC, PaginationSC } from 'components/public/search/search-styled';
import styled from 'styled-components';

const ContainerSC = styled.div``;
const ResultsSC = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xsmall};
`;
const QuickFiltersSC = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.space.xxsmall};
  margin-bottom: ${({ theme }) => theme.space.small};
`;
const FilterButtonSC = styled.button`
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0 16px;
  text-align: center;
  border-radius: 20px;
  border-style: solid;
  border-width: ${props => props.$isSelected ? '2px' : '1px'};
  border-color: ${props => props.$isSelected ? '#222222' : '#DDDDDD'};
  background-color: ${props => props.$isSelected ? '#F7F7F7' : '#FFFFFF'};
  transition-property: transform, background-color, border-color;
  transition-duration: 0.15s;
  transition-timing-function: cubic-bezier(0.2,0,0,1);
  cursor: pointer;
  &:hover {
    border-color: #000000;
  }
`;

const BusinessBookingsList = ({ data = [], pagination, filter, onFilterChange, loadMore, onApprove, onReject }) => {
  const { t } = useI18n();

  const _onApprove = useCallback(id => {
    showConfirmationModal({
      message: t('BusinessBookingsList.approve.confirm'),
      confirmLabel: t('ConfirmModal.confirm'),
      cancelLabel: t('ConfirmModal.cancel'),
    })
      .then(() => onApprove(id))
      .catch(() => {});
  }, [onApprove, t]);

  const _onReject = useCallback(id => {
    showConfirmationModal({
      message: t('BusinessBookingsList.approve.reject'),
      confirmLabel: t('ConfirmModal.confirm'),
      cancelLabel: t('ConfirmModal.cancel'),
    })
      .then(() => onReject(id))
      .catch(() => {});
  }, [onReject, t]);

  return (
    <ContainerSC>
      <QuickFiltersSC>
        <FilterButtonSC $isSelected={filter === 'pending'} onClick={() => onFilterChange('pending')}>{t('BusinessBookingsList.filters.pending')}</FilterButtonSC>
        <FilterButtonSC $isSelected={filter === 'current'} onClick={() => onFilterChange('current')}>{t('BusinessBookingsList.filters.current')}</FilterButtonSC>
        <FilterButtonSC $isSelected={filter === 'upcoming'} onClick={() => onFilterChange('upcoming')}>{t('BusinessBookingsList.filters.upcoming')}</FilterButtonSC>
        <FilterButtonSC $isSelected={filter === 'all'} onClick={() => onFilterChange('all')}>{t('BusinessBookingsList.filters.all')}</FilterButtonSC>
      </QuickFiltersSC>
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
        !!data.length && (
          <ResultsSC>
            {
              data.map(item => (
                <BusinessBookingTeaser
                  key={item.id}
                  id={item.id}
                  client={item.user.name}
                  guests={item.guests}
                  amount={item.offer.total ? item.offer.total / 100 : 0}
                  from={item.from}
                  to={item.to}
                  bookStatus={item.bookStatus}
                  paymentStatus={item.paymentStatus}
                  onApprove={() => _onApprove(item.id)}
                  onReject={() => _onReject(item.id)}
                />
              ))
            }
          </ResultsSC>
        )
      }
      {
        pagination.hasMore && (
          <PaginationSC>
            <Button
              color="primary"
              variant="contained"
              onClick={loadMore}
            >
              {t('search.load.more')}
            </Button>
          </PaginationSC>
        )
      }
    </ContainerSC>
  );
};

BusinessBookingsList.propTypes = {
  data: PropTypes.array.isRequired,
  pagination: PropTypes.shape({
    hasMore: PropTypes.bool.isRequired,
    page: PropTypes.number.isRequired,
  }).isRequired,
  filter: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  loadMore: PropTypes.func.isRequired,
  onApprove: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};

export default BusinessBookingsList;
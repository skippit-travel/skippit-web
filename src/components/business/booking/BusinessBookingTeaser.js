import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import styled from 'styled-components';
import useOpenState from 'hooks/general/useOpenState';
import { MenuItemButton } from 'components/general/menu';
import BookingStatus from 'utils/vars/bookings/BookingStatus';
import PaymentStatus from 'utils/vars/bookings/PaymentStatus';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import DropDownMenu from 'components/general/menu/DropDownMenu';

function getClassForBookingStatus(status) {
  if (BookingStatus.APPROVAL_PENDING === status) return 'warning';
  if (BookingStatus.APPROVED === status) return 'success';
  if (BookingStatus.REJECTED === status || BookingStatus.CANCELED === status) return 'error';
  return 'primary';
}

function getClassForPaymentStatus(status) {
  if (PaymentStatus.PAYMENT_PENDING === status) return 'warning';
  if (PaymentStatus.PAYMENT_CONFIRMED === status) return 'success';
  return 'primary';
}

const ContainerSC = styled.div`
  padding: ${props => props.theme.space.small};
  border-radius: ${props => props.theme.border.radius.small};
  box-shadow: 0 2px 7px rgba(0, 0, 0, .15);
  &:hover {
    box-shadow: 0 1px 3px rgba(0, 0, 0, .12), 0 1px 2px rgba(0,0,0,.24);
  }
  display: grid;
  gap: ${props => props.theme.space.xxsmall};
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    'id bookStatus'
    'client paymentStatus'
    'guests amount';
  ${(props) => props.theme.media.tablet`
    display: flex;
    gap: ${props => props.theme.space.medium};
  `}
  
`;
const ColumnSC = styled.span`
  display: inline-block;
  grid-area: ${props => props.$area};
  justify-self: ${props => props.$area === 'amount' ? 'end' : 'start'};
  ${(props) => props.theme.media.tablet`
    width: ${props => props.$width ? `${props.$width}%` : 'auto'};
  `}
`;
const StatusSC = styled.div`
  justify-self: end;
  color: ${props => props.theme.palette[props.$status].main};
  ${props => props.$isMarginLeft ? 'margin-left: auto;' : ''}
`;
const StatusContainerSC = styled.div`
  position: relative;
  ${props => props.$isMarginLeft ? 'margin-left: auto;' : ''}
`;
const StatusTriggerSC = styled.button`
  color: ${props => props.theme.palette[props.$status].main};
  font-size: ${props => props.theme.font.size.medium};
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`;
const StatusMenuSC = styled(DropDownMenu)`
  top: calc(100% + 5px);
  z-index: 99;
  ul {
    padding: ${props => props.theme.space.xsmall};
  }
`;
const StatusMenuItemSC = styled(MenuItemButton)`
  button {
    display: block;
    width: 100%;
    text-align: left;
  }
`;

const BusinessBookingTeaser = ({ id, client, guests, amount, bookStatus, paymentStatus, onApprove, onReject }) => {
  const { t } = useI18n();
  const { elementRef, isOpen, setOpen } = useOpenState(false);
  return (
    <ContainerSC>
      <ColumnSC $width={8} $area='id'>#{id}</ColumnSC>
      <ColumnSC $width={15} $area='client'>{client}</ColumnSC>
      <ColumnSC $width={10} $area='guests'>{t('BusinessBookingTeaser.guests', { smart_count: guests ?? 0 })}</ColumnSC>
      <ColumnSC $width={14} $area='amount'>{formatCurrency(amount)}</ColumnSC>
      {
        BookingStatus.APPROVAL_PENDING !== bookStatus && (
          <StatusSC $status={getClassForBookingStatus(bookStatus)} $isMarginLeft>{t(bookStatus)}</StatusSC>
        )
      }
      {
        BookingStatus.APPROVAL_PENDING === bookStatus && (
          <StatusContainerSC $width={20} $area='bookStatus' ref={elementRef} $isMarginLeft>
            <StatusTriggerSC
              type="button"
              $status={getClassForBookingStatus(bookStatus)}
              onClick={() => setOpen(state => !state)}
            >
              {t(bookStatus)}
            </StatusTriggerSC>
            <StatusMenuSC isOpen={isOpen}>
              <li>
                <StatusMenuItemSC onClick={onApprove}>{t('BusinessBookingTeaser.approve')}</StatusMenuItemSC>
                <StatusMenuItemSC onClick={onReject}>{t('BusinessBookingTeaser.reject')}</StatusMenuItemSC>
              </li>
            </StatusMenuSC>
          </StatusContainerSC>
        )
      }
      <StatusSC $area='paymentStatus' $status={getClassForPaymentStatus(paymentStatus)}>{t(paymentStatus)}</StatusSC>
    </ContainerSC>
  );
};

BusinessBookingTeaser.propTypes = {
  id: PropTypes.number.isRequired,
  client: PropTypes.string.isRequired,
  guests: PropTypes.number.isRequired,
  amount: PropTypes.number.isRequired,
  bookStatus: PropTypes.string.isRequired,
  paymentStatus: PropTypes.string.isRequired,
  onApprove: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};

export default BusinessBookingTeaser;
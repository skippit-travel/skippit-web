import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import routes from 'utils/vars/routes';
import Link from 'components/general/link/Link';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import { getClassForBookingStatus, getClassForPaymentStatus } from 'utils/helpers/booking-helpers';
import styled from 'styled-components';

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
    'crew paymentStatus'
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

const UserBookingTeaser = ({ id, crew, guests, amount, bookStatus, paymentStatus }) => {
  const { t } = useI18n();
  return (
    <ContainerSC>
      <ColumnSC $width={8} $area='id'><Link href={`${routes.BOOKINGS}/${id}`}>#{id}</Link></ColumnSC>
      <ColumnSC $width={15} $area='crew'>{crew}</ColumnSC>
      <ColumnSC $width={10} $area='guests'>{t('BusinessBookingTeaser.guests', { smart_count: guests ?? 0 })}</ColumnSC>
      <ColumnSC $width={14} $area='amount'>{formatCurrency(amount)}</ColumnSC>
      <StatusSC $area='bookStatus' $status={getClassForBookingStatus(bookStatus)} $isMarginLeft>{t(bookStatus)}</StatusSC>
      <StatusSC $area='paymentStatus' $status={getClassForPaymentStatus(paymentStatus)}>{t(paymentStatus)}</StatusSC>
    </ContainerSC>
  );
};

UserBookingTeaser.propTypes = {
  id: PropTypes.number.isRequired,
  crew: PropTypes.string.isRequired,
  guests: PropTypes.number.isRequired,
  amount: PropTypes.number.isRequired,
  bookStatus: PropTypes.string.isRequired,
  paymentStatus: PropTypes.string.isRequired,
};

export default UserBookingTeaser;
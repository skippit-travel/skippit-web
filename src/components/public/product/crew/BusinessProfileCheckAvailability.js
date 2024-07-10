import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import { useRef, useState } from 'react';
import Button from 'components/general/button';
import Divider from 'components/general/Divider';
import OfferShape from 'utils/shapes/OfferShape';
import { MeInfoShape } from 'utils/shapes/MeInfoShape';
import useBookEnabled from 'hooks/book/useBookEnabled';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import NumberInput from 'components/general/inputs/NumberInput';
import Typography from 'components/general/typography/Typography';
import DateRangeInput from 'components/general/inputs/DateRangeInput';
import { format, equalDateNoTime, getDateRangeExclusive } from 'utils/date';
import styled from 'styled-components';

const CheckAvailabilitySC = styled.div`
  display: none;
  background: white;
  padding: ${props => props.theme.space.small};
  border-radius: ${props => props.theme.border.radius.primary};
  border: 1px solid ${props => props.theme.border.color.primary};
  box-shadow: 0 2px 7px rgba(0, 0, 0, .15);
  ${({ theme }) => theme.media.desktop`
    display: block;
    width: 370px;
  `}
`;
const AddDatesSC = styled.span`
  display: block;
  margin-bottom: ${props => props.theme.space.small};
  color: ${props => props.theme.palette.primary.light};
  font-style: italic;
`;
const DateRangeInputSC = styled(DateRangeInput)`
  .MuiDateRangePickerDay-notSelectedDate {
    &.Mui-disabled {
      text-decoration: line-through;
    }
    &:not(.MuiDateRangePickerDay-dayInsideRangeInterval) {
      &:not(.Mui-disabled) {
        &:after {
          content: '';
          width: 4px;
          height: 4px;
          background: green;
          border-radius: 50%;
          position: absolute;
          bottom: 5px;
          left: calc(50% - 2px);
        }
        &:hover {
          &:after {
            bottom: 4px;
          }
        }
      }
    }
  }
`;
const NumberInputSC = styled(NumberInput)`
  && {
      width: 100%;
      margin-top: ${props => props.theme.space.xsmall};
  }
`;
const NotAvailableSC = styled.div`
  margin-top: ${props => props.theme.space.small};
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;
const OfferSC = styled.div`
  margin-top: ${props => props.theme.space.small};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space.xxsmall};
`;
const OfferItemSC = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: ${props => props.theme.font.size.medium};
`;
const OfferTotalSC = styled(OfferItemSC)`
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;
const SubmitContainerSC = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: ${props => props.theme.space.small};
`;
const NoChargeSC = styled(Typography)`
  && {
    text-align: center;
    color: ${props => props.theme.palette.primary.light};
    font-size: ${props => props.theme.font.size.small};
  }
`;
const SubmitButtonSC = styled(Button)`
  && {
    width: 100%;
    margin-top: ${props => props.theme.space.xxsmall};
  }
  &.Mui-disabled {
    color: #FFF;
    background-color: rgba(0, 0, 0, 0.12);
  }
`;

const BusinessProfileCheckAvailability = ({ from, to, guests, availableDates, offer, meInfo, onBook, className = '' }) => {
  const { t } = useI18n();
  const router = useRouter();
  const isBookEnabled = useBookEnabled(!!offer, meInfo);
  const [isDateOpen, setIsDateOpen] = useState(false);
  const dateRangeRef = useRef();

  async function onBookLocal() {
    if (from && to) {
      onBook();
    }
    else {
      setIsDateOpen(true);
    }
  }

  function onRangeChange([rangeFrom, rangeTo]) {
    router.push({
      query: {
        ...router.query,
        from: rangeFrom && format(rangeFrom, 'yyyy-MM-dd', { awareOfUnicodeTokens: true }),
        to: rangeTo && format(rangeTo, 'yyyy-MM-dd', { awareOfUnicodeTokens: true }),
      },
    });
  }

  function onGuestsChange(e) {
    router.push({
      query: { ...router.query, guests: e.target.value }
    });
  }

  return (
    <CheckAvailabilitySC className={`BusinessProfileCheckAvailability ${className}`}>
      {
        offer === undefined && (
          <AddDatesSC>{t('BusinessProfileCheckAvailability.add-dates')}</AddDatesSC>
        )
      }
      <DateRangeInputSC
        open={isDateOpen}
        startRef={dateRangeRef}
        value={[
          from ? new Date(from) : null,
          to ? new Date(to) : null,
        ]}
        labels={{
          start: t('BusinessProfileCheckAvailability.check-in'),
          end: t('BusinessProfileCheckAvailability.check-out')
        }}
        disablePast
        shouldDisableDate={day => availableDates?.filter(avDay => equalDateNoTime(day, avDay))?.length === 0}
        onOpen={() => setIsDateOpen(true)}
        onClose={() => setIsDateOpen(false)}
        onChange={onRangeChange}
      />
      <NumberInputSC
        name="guests"
        label={t('BusinessProfileCheckAvailability.guests')}
        value={guests}
        onChange={onGuestsChange}
        variant="outlined"
      />
      {
        offer === null && (
          <NotAvailableSC>{t('BusinessProfileCheckAvailability.not-available')}</NotAvailableSC>
        )
      }
      {
        offer && (
          <OfferSC>
            <OfferItemSC>
              <span>{t('BusinessProfileCheckAvailability.days', { smart_count: getDateRangeExclusive(new Date(from), new Date(to)).length })}</span>
              <span>{formatCurrency(offer?.amount)}</span>
            </OfferItemSC>
            <OfferItemSC>
              <span>{t('BusinessProfileCheckAvailability.skippit.fees')}</span>
              <span>{formatCurrency(offer?.commission)}</span>
            </OfferItemSC>
            <OfferItemSC>
              <span>{t('BusinessProfileCheckAvailability.vat')}</span>
              <span>{formatCurrency(offer?.vat)}</span>
            </OfferItemSC>
            <Divider />
            <OfferTotalSC>
              <span>{t('BusinessProfileCheckAvailability.total')}</span>
              <span>{formatCurrency(offer?.total)}</span>
            </OfferTotalSC>
          </OfferSC>
        )
      }
      <SubmitContainerSC>
        <NoChargeSC variant="span">{t('BusinessProfileCheckAvailability.no-charge')}</NoChargeSC>
        <SubmitButtonSC
          type="button"
          color="primary"
          variant="contained"
          onClick={onBookLocal}
          disabled={!isBookEnabled}
        >
          {t('BusinessProfileCheckAvailability.request')}
        </SubmitButtonSC>
      </SubmitContainerSC>
    </CheckAvailabilitySC>
  );
};

BusinessProfileCheckAvailability.propTypes = {
  from: PropTypes.string,
  to: PropTypes.string,
  guests: PropTypes.string,
  availableDates: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  offer: OfferShape,
  meInfo: MeInfoShape,
  onBook: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default BusinessProfileCheckAvailability;

import PropTypes from 'prop-types';
import { useState, forwardRef } from 'react';
import { useRouter } from 'next/router';
import { format, equalDateNoTime } from 'utils/date';
import useI18n from 'i18n/useI18n';
import OfferShape from 'utils/shapes/OfferShape';
import { formatCurrency } from 'utils/helpers/locale-helpers';
import Dialog from '@mui/material/Dialog';
import Button from 'components/general/button';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import styled from 'styled-components';

const DialogSC = styled(Dialog)`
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
const CheckAvailabilitySC = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: ${props => props.theme.space.medium} calc(1em + ${props => props.theme.space.xxsmall});
  border-top: 1px solid ${props => props.theme.border.color.primary};
  box-shadow: 0 0 7px rgba(0, 0, 0, .15);
  background: white;
  ${(props) => props.theme.media.desktop`
    display: none;
  `}
`;
const OfferSC = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;
const CostSC = styled.span`
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;
const DatesSC = styled.span`
  text-decoration: underline;
  font-size: ${props => props.theme.font.size.small};
`;
const AddDatesSC = styled.span`
  display: block;
  color: ${props => props.theme.palette.primary.light};
  font-style: italic;
`;
const NotAvailableSC = styled.span`
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;
const SubmitButtonSC = styled(Button)`
  font-size: 13px;
`;


// eslint-disable-next-line react/display-name
const Field = forwardRef(({ from, to, offer, setOpen }, ref) => {
  const { t } = useI18n();
  return (
    <button ref={ref} onClick={() => setOpen(state => !state)}>
      {
        offer === undefined && (
          <AddDatesSC>{t('BusinessProfileCheckAvailabilityMobile.add-dates')}</AddDatesSC>
        )
      }
      {
        offer === null && (
          <NotAvailableSC>{t('BusinessProfileCheckAvailabilityMobile.not-available')}</NotAvailableSC>
        )
      }
      {
        offer && (
          <OfferSC>
            <CostSC>{formatCurrency(offer?.total)}</CostSC>
            {
              from && to && (
                <DatesSC>
                  {`${format(new Date(from), 'LLL d')} - ${format(new Date(to), 'LLL d')}`}
                </DatesSC>
              )
            }
          </OfferSC>
        )
      }
    </button>
  )
});
Field.propTypes = {
  from: PropTypes.string,
  to: PropTypes.string,
  offer: OfferShape,
  setOpen: PropTypes.func.isRequired,
};

const BusinessProfileCheckAvailabilityMobile = ({ id, from, to, availableDates, offer, requireApproval, onBook }) => {
  const { t } = useI18n();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  function onBookLocal() {
    if (from && to) {
      onBook();
      return;
    }
    setIsOpen(true);
  }

  function onRangeChange([rangeFrom, rangeTo]) {
    router.push({
      query: {
        id,
        from: rangeFrom && format(rangeFrom, 'yyyy-MM-dd', { awareOfUnicodeTokens: true }),
        to: rangeTo && format(rangeTo, 'yyyy-MM-dd', { awareOfUnicodeTokens: true }),
      },
    });
  }

  return (
    <CheckAvailabilitySC>
      <DateRangePicker
        open={isOpen}
        onClose={() => setIsOpen(false)}
        value={[
          from ? new Date(from) : null,
          to ? new Date(to) : null,
        ]}
        disablePast
        shouldDisableDate={day => availableDates?.filter(avDay => equalDateNoTime(day, avDay))?.length === 0}
        onChange={onRangeChange}
        slots={{
          field: Field,
          dialog: DialogSC,
        }}
        slotProps={{
          field: {
            from,
            to,
            offer,
            setOpen: setIsOpen,
          },
        }}
      />
      {
        !requireApproval && (
          <SubmitButtonSC
            type="button"
            color="primary"
            variant="contained"
            onClick={onBookLocal}
          >
            {t('BusinessProfileCheckAvailabilityMobile.book')}
          </SubmitButtonSC>
        )
      }
      {
        requireApproval && (
          <SubmitButtonSC
            type="button"
            color="primary"
            variant="contained"
            onClick={onBookLocal}
          >
            {t('BusinessProfileCheckAvailabilityMobile.request')}
          </SubmitButtonSC>
        )
      }
    </CheckAvailabilitySC>
  );
};

BusinessProfileCheckAvailabilityMobile.propTypes = {
  id: PropTypes.number.isRequired,
  from: PropTypes.string,
  to: PropTypes.string,
  availableDates: PropTypes.arrayOf(PropTypes.instanceOf(Date)).isRequired,
  offer: OfferShape,
  requireApproval: PropTypes.bool.isRequired,
  onBook: PropTypes.func.isRequired,
};

export default BusinessProfileCheckAvailabilityMobile;

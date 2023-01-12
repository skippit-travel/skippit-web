import PropTypes from 'prop-types';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { format, equalDate } from 'utils/date';
import OfferShape from 'utils/shapes/OfferShape';
import Button from 'components/general/button';
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker';
import styled from 'styled-components';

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
  ${(props) => props.theme.breakpoints.desktop`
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
const DateRangeInputSC = styled(DateRangePicker)`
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
const SubmitButtonSC = styled(Button)`
  font-size: 13px;
`;

const BusinessProfileCheckAvailabilityMobile = ({ id, from, to, availableDates, offer, requireApproval, onBook, t }) => {
  const router = useRouter();
  const [isOpen, setOpen] = useState(false);

  function onBookLocal() {
    if (from && to) {
      onBook();
      return;
    }
    setOpen(true);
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
      <DateRangeInputSC
        open={isOpen}
        onClose={() => setOpen(false)}
        value={[
          from ? new Date(from) : null,
          to ? new Date(to) : null,
        ]}
        disablePast
        shouldDisableDate={day => availableDates?.filter(avDay => equalDate(day, avDay))?.length === 0}
        onChange={onRangeChange}
        renderInput={() => (
          <>
            <button onClick={() => setOpen(state => !state)}>
              {
                offer === undefined && (
                  <AddDatesSC>{t('public.profile.availability.add-dates')}</AddDatesSC>
                )
              }
              {
                offer === null && (
                  <NotAvailableSC>{t('public.profile.availability.not-available')}</NotAvailableSC>
                )
              }
              {
                offer && (
                  <OfferSC>
                    <CostSC>
                      &euro;
                      {offer?.total}
                    </CostSC>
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
          </>
        )}
      />
      {
        !requireApproval && (
          <SubmitButtonSC
            type="button"
            color="primary"
            variant="contained"
            onClick={onBookLocal}
          >
            {t('public.profile.availability.book')}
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
            {t('public.profile.availability.request')}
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
  t: PropTypes.func.isRequired,
};

BusinessProfileCheckAvailabilityMobile.defaultProps = {
  from: undefined,
  to: undefined,
  offer: undefined,
};

export default BusinessProfileCheckAvailabilityMobile;

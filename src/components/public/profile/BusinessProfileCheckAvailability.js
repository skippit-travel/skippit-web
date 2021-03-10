import PropTypes from 'prop-types';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { format, equalDate } from 'utils/date';
import { Backend, ajaxService } from 'actions';
import transformOffer from 'utils/transform/transform-offer';
import Button from 'components/general/button';
import DateRangeInput from 'components/general/inputs/DateRangeInput';
import styled from 'styled-components';

const CheckAvailabilitySC = styled.div`
  padding: ${props => props.theme.space.small};
  border-radius: ${props => props.theme.border.radius.primary};
  border: 1px solid ${props => props.theme.border.color.primary};
  box-shadow: 0 2px 7px rgba(0, 0, 0, .15);
`;
const AddDatesSC = styled.span`
  display: block;
  margin-bottom: ${props => props.theme.space.small};
  color: ${props => props.theme.palette.primary.light};
  font-style: italic;
`;
const NotAvailableSC = styled.div`
  margin-top: ${props => props.theme.space.small};
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;
const OfferSC = styled.div`
  margin-top: ${props => props.theme.space.small};
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  font-size: ${props => props.theme.font.size.large};
`;
const SubmitButtonSC = styled(Button)`
  width: 100%;
  margin-top: ${props => props.theme.space.small};
`;

const BusinessProfileCheckAvailability = ({ id, requireApproval, onBook }) => {
  const router = useRouter();
  const { from, to } = router.query;
  const [config, setConfig] = useState({});
  const [offer, setOffer] = useState('loading');

  useEffect(() => {
    ajaxService.get(Backend.AVAILABILITIES, { accountId: id })
      .then(res => setConfig({
        min: res.minDays,
        max: res.maxDays,
        availabilities: res.data.availabilities
          ?.flatMap(a => a.items.map(i => new Date(i.date)))
          ?.sort((a, b) => new Date(a) - new Date(b)),
      }));
  }, [id]);

  useEffect(() => {
    if (id && from && to) {
      ajaxService.get(Backend.CHECK_AVAILABILITY, { path: id, from, to })
        .then(res => setOffer(transformOffer(res.data.offer)));
    } else {
      setOffer(undefined);
    }
  }, [id, from, to, router]);

  const onRangeChange = useCallback(([rangeFrom, rangeTo]) => {
    router.push({
      query: {
        id,
        from: rangeFrom && format(rangeFrom, 'yyyy-MM-dd', { awareOfUnicodeTokens: true }),
        to: rangeTo && format(rangeTo, 'yyyy-MM-dd', { awareOfUnicodeTokens: true }),
      },
    });
  }, [router]);

  return (
    <CheckAvailabilitySC>
      {
        !offer && (
          <AddDatesSC>Add dates for prices</AddDatesSC>
        )
      }
      <DateRangeInput
        value={[
          from ? new Date(from) : null,
          to ? new Date(to) : null,
        ]}
        disablePast
        shouldDisableDate={day => config?.availabilities?.filter(avDay => equalDate(day, avDay))?.length === 0}
        onChange={onRangeChange}
      />
      {
        !requireApproval && (
          <SubmitButtonSC
            type="button"
            color="primary"
            variant="contained"
            onClick={onBook}
          >
            Book
          </SubmitButtonSC>
        )
      }
      {
        offer?.eurocents === 0 && (
          <NotAvailableSC>Not available</NotAvailableSC>
        )
      }
      {
        offer?.eurocents > 0 && (
          <OfferSC>
            <span>Total</span>
            <span>
              &euro;
              {offer?.eurocents}
            </span>
          </OfferSC>
        )
      }
      {
        requireApproval && (
          <SubmitButtonSC
            type="button"
            color="primary"
            variant="contained"
            onClick={onBook}
          >
            Request to Book
          </SubmitButtonSC>
        )
      }
    </CheckAvailabilitySC>
  );
};

BusinessProfileCheckAvailability.propTypes = {
  id: PropTypes.number.isRequired,
  requireApproval: PropTypes.bool.isRequired,
  onBook: PropTypes.func.isRequired,
};

export default BusinessProfileCheckAvailability;

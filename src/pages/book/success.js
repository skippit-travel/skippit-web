import { useState, useEffect } from 'react';
import { withAuth } from 'auth';
import { useRouter } from 'next/router';
import { Backend, ajaxService } from 'actions';
import { CheckCircleIcon } from 'components/general/icons';
import LayoutDefault from 'components/layout/LayoutDefault';
import NotFoundComponent from 'components/general/NotFoundComponent';
import styled from 'styled-components';

const ContainerSC = styled.div`
    text-align: center;
    ${(props) => props.theme.media.tablet`
        width: 500px;
        margin: 0 auto;
    `}
`;
const SuccessIconSC = styled(CheckCircleIcon)`
    && {
        margin: 6vh 0;
        color: #22bf79;
        font-size: 160px;
    }
`;
const DividerSC = styled.div`
    margin: 20px 0;
    border-top: 3px solid ${props => props.theme.border.color.primary};
`;
const TitleSC = styled.h1`
    margin-bottom: 20px;
`;
const OrderNumberSC = styled.span`
    font-weight: 500;
    font-size: ${props => props.theme.font.size.large};
`;
const OrderAmountSC = styled.span`
    font-weight: 500;
    font-size: ${props => props.theme.font.size.xlarge};
`;

const PaymentSuccessPage = () => {
  const router = useRouter();
  const [booking, setBooking] = useState(undefined);

  useEffect(() => {
    if (router.query.order) {
      ajaxService.get(Backend.BOOKINGS, router.query.order)
        .then(res => setBooking(res.data))
        .catch(() => setBooking(null));
    }
  }, [router.query.order]);

  if (booking === undefined) return null;
  if (!router.query.order || booking === null) return (
    <LayoutDefault>
      <NotFoundComponent />
    </LayoutDefault>
  );
  return (
    <LayoutDefault>
      <ContainerSC>
        <SuccessIconSC color="success" />
        <TitleSC>Book request successful!</TitleSC>
        <OrderNumberSC>{`Order: #${router.query.order}`}</OrderNumberSC>
        <DividerSC />
        <OrderAmountSC>{`Amount: ${String.fromCharCode(8364)}${booking.total / 100}`}</OrderAmountSC>
      </ContainerSC>
    </LayoutDefault>
  );
}

export default withAuth(PaymentSuccessPage);

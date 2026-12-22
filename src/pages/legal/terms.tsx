import useI18n from 'i18n/use-i18n';
import LegalPage from 'components/legal/legal-page';
import TermsGreek from 'components/legal/terms-greek';

const TermsEnglish = () => (
  <>
    <p>Please read the following terms and conditions carefully before renting a skipper and boat from Skippit. By making a reservation and renting our skipper and boat services, you agree to abide by these terms and conditions.</p>

    <h2>1. Reservation and Payment:</h2>
    <ul>
      <li>Reservations must be made in advance and are subject to availability.</li>
      <li>You pay the full price of your booking by card through Skippit. There is no booking deposit.</li>
      <li>If you pay before your booking is accepted, we place a hold on your card for the full price and charge it only once the booking is accepted. If your request is declined, cancelled before it is accepted, or not answered within 24 hours, we release the hold and you are not charged.</li>
      <li>If you book a yacht and a skipper together, you make one payment for the whole trip. We hold the total on your card once and charge it only when both the charter company and the skipper have accepted. If either of them declines, or the request expires, neither is booked and we release the whole hold.</li>
      <li>An instant booking needs no acceptance: we charge your card when you pay, and the booking is then confirmed.</li>
      <li>Some charter companies ask for extras or a refundable security deposit at the marina. We show these before you book. You pay them directly to the charter company, and they are not part of the price you pay through Skippit.</li>
    </ul>

    <h2>2. Rental Requirements:</h2>
    <ul>
      <li>Renters must meet the minimum age requirement, typically 18 years old or older.</li>
      <li>A valid government-issued photo ID and any necessary licenses or certifications (e.g., sailing licenses) must be presented upon request.</li>
    </ul>

    <h2>3. Safety:</h2>
    <ul>
      <li>The safety of our customers and crew is paramount. All instructions and safety guidelines provided by the skipper must be followed at all times.</li>
      <li>Life jackets and safety equipment must be worn and used as directed.</li>
      <li>In the event of adverse weather conditions or safety concerns, the Company reserves the right to cancel or reschedule the rental.</li>
    </ul>

    <h2>4. Damage and Liability:</h2>
    <ul>
      <li>The renter is responsible for any damage to the boat, its equipment, or any third-party property during the rental period.</li>
      <li>The renter is liable for any injury or harm caused to themselves, others, or the skipper while on the boat.</li>
      <li>The Company is not responsible for personal belongings lost or damaged during the rental.</li>
    </ul>

    <h2>5. Cancellation Policy:</h2>
    <ul>
      <li>You can cancel a booking on Skippit until the day before it starts.</li>
      <li>If you cancel before your card is charged, you pay nothing.</li>
      <li>If you cancel after your card is charged, your refund depends on the day you cancel. Each booking has its own two refund dates and its own partial refund percentage. We show them before you book and in your booking’s details. The dates follow the time in Greece.</li>
      <li>Up to and including the first date, you get a full refund. After that, up to and including the second date, you get the partial refund percentage. After the second date, you get no refund.</li>
      <li>If you booked a yacht and a skipper together, cancelling before both have accepted ends the whole trip. Once both have accepted, you cancel each of them separately: the other stays booked, and your refund is worked out only on the price of the one you cancel.</li>
      <li>If the charter company, the skipper or Skippit has to cancel your booking, you get back everything you paid through Skippit for that booking, whatever the date. If the charter company cannot confirm the yacht, we cancel the whole trip, including a skipper booked with it, and you get back everything you paid through Skippit.</li>
    </ul>

    <h2>6. Refund Policy:</h2>
    <ul>
      <li>Refunds follow the cancellation policy above. We start them automatically when a booking is cancelled, so you do not need to ask for one.</li>
      <li>We send the refund to the card you paid with. It can take a few days to show up there.</li>
      <li>A partial refund is a percentage of the full price you paid through Skippit for the booking, including Skippit fees and VAT.</li>
      <li>There is no refund if you end the rental or return the boat early.</li>
    </ul>

    <h2>7. Alcohol and Substance Abuse:</h2>
    <ul>
      <li>Consumption of alcohol or the use of illegal substances is strictly prohibited on the boat.</li>
      <li>The skipper has the right to refuse service if any person on board is found to be inebriated or using illegal substances.</li>
    </ul>

    <h2>8. Governing Law:</h2>
    <ul>
      <li>These terms and conditions are governed by the laws of Greece.</li>
    </ul>

    <h2>9. Changes to Terms and Conditions:</h2>
    <ul>
      <li>The Company reserves the right to amend these terms and conditions at any time. Any changes will be communicated to renters in advance.</li>
    </ul>

    <h2>10. Severability:</h2>
    <ul>
      <li>If any provision of these terms and conditions is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.</li>
    </ul>

    <p>By renting a skipper and boat from [Your Company Name], you acknowledge that you have read, understood, and agreed to these terms and conditions. Failure to comply with these terms may result in the cancellation of your rental without a refund. If you have any questions or concerns, please contact us before making a reservation.</p>
  </>
);

const TermsAndConditionsPage = () => {
  const { t, locale } = useI18n();
  return (
    <LegalPage title={t('legal.terms.title')} description="meta.terms.description">
      {locale === 'el' ? <TermsGreek /> : <TermsEnglish />}
    </LegalPage>
  );
};

export default TermsAndConditionsPage;

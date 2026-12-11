import useI18n from 'i18n/use-i18n';
import LegalPage from 'components/legal/legal-page';
import TermsGreek from 'components/legal/terms-greek';

const TermsEnglish = () => (
  <>
    <p>Please read the following terms and conditions carefully before renting a skipper and boat from Skippit. By making a reservation and renting our skipper and boat services, you agree to abide by these terms and conditions.</p>

    <h2>1. Reservation and Payment:</h2>
    <ul>
      <li>Reservations must be made in advance and are subject to availability.</li>
      <li>A deposit is required to secure your reservation. The deposit amount will be communicated to you during the booking process.</li>
      <li>Full payment is due before the commencement of the rental period.</li>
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
      <li>Cancellations made within [X] days of the scheduled rental may result in a partial or full loss of the deposit.</li>
      <li>The Company reserves the right to cancel a rental due to unforeseen circumstances. In such cases, a full refund will be provided.</li>
    </ul>

    <h2>6. Refund Policy:</h2>
    <ul>
      <li>Refunds for cancellations or early returns are subject to the Company&apos;s discretion.</li>
      <li>No refunds will be provided for rentals terminated early by the renter.</li>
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

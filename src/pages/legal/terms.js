import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import styles from 'components/legal/legal.module.scss';

const TermsAndConditionsPage = () => {
  return (
    <LayoutDefault title="Terms & Conditions">
      <Typography variant="h3">Terms & Conditions</Typography>
      <span className={styles.sectionParagraph}>Please read the following terms and conditions carefully before renting a skipper and boat from Skippit. By making a reservation and renting our skipper and boat services, you agree to abide by these terms and conditions.</span>

      <span className={styles.sectionTitle}>1. Reservation and Payment:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>Reservations must be made in advance and are subject to availability.</li>
        <li className={styles.sectionLi}>A deposit is required to secure your reservation. The deposit amount will be communicated to you during the booking process.</li>
        <li className={styles.sectionLi}>Full payment is due before the commencement of the rental period.</li>
      </ul>

      <span className={styles.sectionTitle}>2. Rental Requirements:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>Renters must meet the minimum age requirement, typically 18 years old or older.</li>
        <li className={styles.sectionLi}>A valid government-issued photo ID and any necessary licenses or certifications (e.g., sailing licenses) must be presented upon request.</li>
      </ul>

      <span className={styles.sectionTitle}>3. Safety:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>The safety of our customers and crew is paramount. All instructions and safety guidelines provided by the skipper must be followed at all times.</li>
        <li className={styles.sectionLi}>Life jackets and safety equipment must be worn and used as directed.</li>
        <li className={styles.sectionLi}>In the event of adverse weather conditions or safety concerns, the Company reserves the right to cancel or reschedule the rental.</li>
      </ul>

      <span className={styles.sectionTitle}>4. Damage and Liability:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>The renter is responsible for any damage to the boat, its equipment, or any third-party property during the rental period.</li>
        <li className={styles.sectionLi}>The renter is liable for any injury or harm caused to themselves, others, or the skipper while on the boat.</li>
        <li className={styles.sectionLi}>The Company is not responsible for personal belongings lost or damaged during the rental.</li>
      </ul>

      <span className={styles.sectionTitle}>5. Cancellation Policy:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>Cancellations made within [X] days of the scheduled rental may result in a partial or full loss of the deposit.</li>
        <li className={styles.sectionLi}>The Company reserves the right to cancel a rental due to unforeseen circumstances. In such cases, a full refund will be provided.</li>
      </ul>

      <span className={styles.sectionTitle}>6. Refund Policy:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>Refunds for cancellations or early returns are subject to the Company&apos;s discretion.</li>
        <li className={styles.sectionLi}>No refunds will be provided for rentals terminated early by the renter.</li>
      </ul>

      <span className={styles.sectionTitle}>7. Alcohol and Substance Abuse:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>Consumption of alcohol or the use of illegal substances is strictly prohibited on the boat.</li>
        <li className={styles.sectionLi}>The skipper has the right to refuse service if any person on board is found to be inebriated or using illegal substances.</li>
      </ul>

      <span className={styles.sectionTitle}>8. Governing Law:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>These terms and conditions are governed by the laws of Greece.</li>
      </ul>

      <span className={styles.sectionTitle}>9. Changes to Terms and Conditions:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>The Company reserves the right to amend these terms and conditions at any time. Any changes will be communicated to renters in advance.</li>
      </ul>

      <span className={styles.sectionTitle}>10. Severability:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>If any provision of these terms and conditions is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.</li>
      </ul>

      <span className={styles.sectionParagraph}>By renting a skipper and boat from [Your Company Name], you acknowledge that you have read, understood, and agreed to these terms and conditions. Failure to comply with these terms may result in the cancellation of your rental without a refund. If you have any questions or concerns, please contact us before making a reservation.</span>
    </LayoutDefault>
  );
}

export default TermsAndConditionsPage;
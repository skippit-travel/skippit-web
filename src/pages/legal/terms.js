import useI18n from 'i18n/useI18n';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import { SectionTitle, SectionParagraph, SectionUl, SectionLi } from 'components/legal/legal-styled';

const TermsAndConditionsPage = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault title="Terms & Conditions">
      <Typography variant="h3">Terms & Conditions</Typography>
      <SectionParagraph>Please read the following terms and conditions carefully before renting a skipper and boat from Skippit. By making a reservation and renting our skipper and boat services, you agree to abide by these terms and conditions.</SectionParagraph>

      <SectionTitle>1. Reservation and Payment:</SectionTitle>
      <SectionUl>
        <SectionLi>Reservations must be made in advance and are subject to availability.</SectionLi>
        <SectionLi>A deposit is required to secure your reservation. The deposit amount will be communicated to you during the booking process.</SectionLi>
        <SectionLi>Full payment is due before the commencement of the rental period.</SectionLi>
      </SectionUl>

      <SectionTitle>2. Rental Requirements:</SectionTitle>
      <SectionUl>
        <SectionLi>Renters must meet the minimum age requirement, typically 18 years old or older.</SectionLi>
        <SectionLi>A valid government-issued photo ID and any necessary licenses or certifications (e.g., sailing licenses) must be presented upon request.</SectionLi>
      </SectionUl>

      <SectionTitle>3. Safety:</SectionTitle>
      <SectionUl>
        <SectionLi>The safety of our customers and crew is paramount. All instructions and safety guidelines provided by the skipper must be followed at all times.</SectionLi>
        <SectionLi>Life jackets and safety equipment must be worn and used as directed.</SectionLi>
        <SectionLi>In the event of adverse weather conditions or safety concerns, the Company reserves the right to cancel or reschedule the rental.</SectionLi>
      </SectionUl>

      <SectionTitle>4. Damage and Liability:</SectionTitle>
      <SectionUl>
        <SectionLi>The renter is responsible for any damage to the boat, its equipment, or any third-party property during the rental period.</SectionLi>
        <SectionLi>The renter is liable for any injury or harm caused to themselves, others, or the skipper while on the boat.</SectionLi>
        <SectionLi>The Company is not responsible for personal belongings lost or damaged during the rental.</SectionLi>
      </SectionUl>

      <SectionTitle>5. Cancellation Policy:</SectionTitle>
      <SectionUl>
        <SectionLi>Cancellations made within [X] days of the scheduled rental may result in a partial or full loss of the deposit.</SectionLi>
        <SectionLi>The Company reserves the right to cancel a rental due to unforeseen circumstances. In such cases, a full refund will be provided.</SectionLi>
      </SectionUl>

      <SectionTitle>6. Refund Policy:</SectionTitle>
      <SectionUl>
        <SectionLi>Refunds for cancellations or early returns are subject to the Company&apos;s discretion.</SectionLi>
        <SectionLi>No refunds will be provided for rentals terminated early by the renter.</SectionLi>
      </SectionUl>

      <SectionTitle>7. Alcohol and Substance Abuse:</SectionTitle>
      <SectionUl>
        <SectionLi>Consumption of alcohol or the use of illegal substances is strictly prohibited on the boat.</SectionLi>
        <SectionLi>The skipper has the right to refuse service if any person on board is found to be inebriated or using illegal substances.</SectionLi>
      </SectionUl>

      <SectionTitle>8. Governing Law:</SectionTitle>
      <SectionUl>
        <SectionLi>These terms and conditions are governed by the laws of Greece.</SectionLi>
      </SectionUl>

      <SectionTitle>9. Changes to Terms and Conditions:</SectionTitle>
      <SectionUl>
        <SectionLi>The Company reserves the right to amend these terms and conditions at any time. Any changes will be communicated to renters in advance.</SectionLi>
      </SectionUl>

      <SectionTitle>10. Severability:</SectionTitle>
      <SectionUl>
        <SectionLi>If any provision of these terms and conditions is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.</SectionLi>
      </SectionUl>

      <SectionParagraph>By renting a skipper and boat from [Your Company Name], you acknowledge that you have read, understood, and agreed to these terms and conditions. Failure to comply with these terms may result in the cancellation of your rental without a refund. If you have any questions or concerns, please contact us before making a reservation.</SectionParagraph>
    </LayoutDefault>
  );
}

export default TermsAndConditionsPage;
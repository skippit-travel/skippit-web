import useI18n from 'i18n/useI18n';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import { SectionTitle, SectionParagraph, SectionUl, SectionLi } from 'components/legal/legal-styled';

const PrivacyPolicyPage = () => {
  const { t } = useI18n();
  return (
    <LayoutDefault title="Privacy Policy">
      <Typography variant="h3">Privacy Policy</Typography>
      <SectionParagraph>This Privacy Policy explains how Skippit collects, uses, and protects the personal data of our customers, website visitors, and individuals who interact with our services. We are committed to safeguarding your privacy and ensuring the security of your personal information.</SectionParagraph>

      <SectionTitle>1. Data Collection and Usage</SectionTitle>
      <SectionParagraph>We may collect and process the following types of personal data:</SectionParagraph>
      <SectionUl>
        <SectionLi>Contact Information: Name, email address, phone number, and postal address.</SectionLi>
        <SectionLi>Identification Information: Government-issued identification (e.g., passport or ID card) for skipper and boat rental purposes.</SectionLi>
        <SectionLi>Payment Information: Credit card details or other payment information for billing and payment processing.</SectionLi>
        <SectionLi>Communication Data: Correspondence, customer support inquiries, and feedback.</SectionLi>
        <SectionLi>Website Usage Data: Information about how you use our website, including IP addresses, browser types, and referral sources.</SectionLi>
      </SectionUl>
      <SectionParagraph>We use this information for the following purposes:</SectionParagraph>
      <SectionUl>
        <SectionLi>To fulfill skipper and boat rental agreements.</SectionLi>
        <SectionLi>To process payments.</SectionLi>
        <SectionLi>To communicate with you about bookings, inquiries, and customer support.</SectionLi>
        <SectionLi>To improve our services and website.</SectionLi>
        <SectionLi>To comply with legal and regulatory obligations.</SectionLi>
      </SectionUl>

      <SectionTitle>2. Data Retention</SectionTitle>
      <SectionParagraph>We will retain your personal data for as long as necessary to fulfill the purposes for which it was collected or as required by applicable laws and regulations.</SectionParagraph>

      <SectionTitle>3. Data Security</SectionTitle>
      <SectionParagraph>We implement appropriate technical and organizational measures to protect your personal data from unauthorized access, disclosure, alteration, or destruction.</SectionParagraph>

      <SectionTitle>4. Sharing Personal Data</SectionTitle>
      <SectionParagraph>We do not sell or rent your personal data to third parties. However, we may share your data with:</SectionParagraph>
      <SectionUl>
        <SectionLi>Skippers and boat crew members for rental purposes.</SectionLi>
        <SectionLi>Service providers who assist us with payment processing, customer support, and website management.</SectionLi>
      </SectionUl>

      <SectionTitle>5. Cookies and Analytics</SectionTitle>
      <SectionParagraph>Our website may use cookies to improve user experience and collect data for analytics. You can manage cookie preferences in your browser settings.</SectionParagraph>

      <SectionTitle>6. Your Rights</SectionTitle>
      <SectionParagraph>You have the following rights regarding your personal data:</SectionParagraph>
      <SectionUl>
        <SectionLi>Access: Request access to your personal data.</SectionLi>
        <SectionLi>Rectification: Request correction of inaccurate or incomplete data.</SectionLi>
        <SectionLi>Erasure: Request deletion of your data under certain circumstances.</SectionLi>
        <SectionLi>Data Portability: Request a copy of your data in a commonly used format.</SectionLi>
        <SectionLi>Objection: Object to the processing of your data under certain circumstances.</SectionLi>
        <SectionLi>Withdrawal of Consent: If we rely on your consent for processing, you may withdraw it at any time.</SectionLi>
      </SectionUl>

      <SectionTitle>7. Contact Information</SectionTitle>
      <SectionParagraph>If you have questions, concerns, or requests regarding your personal data or this Privacy Policy, please contact us at support@skippitravel.com.</SectionParagraph>

      <SectionTitle>8. Changes to this Privacy Policy</SectionTitle>
      <SectionParagraph>We reserve the right to update this Privacy Policy to reflect changes in our data practices or legal requirements. Updates will be posted on our website.</SectionParagraph>
    </LayoutDefault>
  );
}

export default PrivacyPolicyPage;
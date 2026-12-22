import useI18n from 'i18n/use-i18n';
import LegalPage from 'components/legal/legal-page';
import PrivacyGreek from 'components/legal/privacy-greek';

const PrivacyEnglish = () => (
  <>
    <p>This Privacy Policy explains how Skippit collects, uses, and protects the personal data of our customers, website visitors, and individuals who interact with our services. We are committed to safeguarding your privacy and ensuring the security of your personal information.</p>

    <h2>1. Data Collection and Usage</h2>
    <p>We may collect and process the following types of personal data:</p>
    <ul>
      <li>Contact Information: Name, email address, phone number, and postal address.</li>
      <li>Identification Information: Government-issued identification (e.g., passport or ID card) for skipper and boat rental purposes.</li>
      <li>Payment Information: Credit card details or other payment information for billing and payment processing.</li>
      <li>Communication Data: Correspondence, customer support inquiries, and feedback.</li>
      <li>Website Usage Data: Information about how you use our website, including IP addresses, browser types, and referral sources.</li>
    </ul>
    <p>We use this information for the following purposes:</p>
    <ul>
      <li>To fulfill skipper and boat rental agreements.</li>
      <li>To process payments.</li>
      <li>To communicate with you about bookings, inquiries, and customer support.</li>
      <li>To improve our services and website.</li>
      <li>To comply with legal and regulatory obligations.</li>
    </ul>

    <h2>2. Data Retention</h2>
    <p>We will retain your personal data for as long as necessary to fulfill the purposes for which it was collected or as required by applicable laws and regulations.</p>

    <h2>3. Data Security</h2>
    <p>We implement appropriate technical and organizational measures to protect your personal data from unauthorized access, disclosure, alteration, or destruction.</p>

    <h2>4. Sharing Personal Data</h2>
    <p>We do not sell or rent your personal data to third parties. However, we may share your data with:</p>
    <ul>
      <li>Skippers and boat crew members for rental purposes.</li>
      <li>Service providers who assist us with payment processing, customer support, and website management.</li>
    </ul>

    <h2>5. Cookies</h2>
    <p>Our website uses cookies, for example to keep you logged in. Our Cookie Policy lists each one, what it is for and how long it stays. You can block or delete cookies in your browser settings.</p>

    <h2>6. Your Rights</h2>
    <p>You have the following rights regarding your personal data:</p>
    <ul>
      <li>Access: Request access to your personal data.</li>
      <li>Rectification: Request correction of inaccurate or incomplete data.</li>
      <li>Erasure: Request deletion of your data under certain circumstances.</li>
      <li>Data Portability: Request a copy of your data in a commonly used format.</li>
      <li>Objection: Object to the processing of your data under certain circumstances.</li>
      <li>Withdrawal of Consent: If we rely on your consent for processing, you may withdraw it at any time.</li>
    </ul>

    <h2>7. Contact Information</h2>
    <p>If you have questions, concerns, or requests regarding your personal data or this Privacy Policy, please contact us at support@skippitravel.com.</p>

    <h2>8. Changes to this Privacy Policy</h2>
    <p>We reserve the right to update this Privacy Policy to reflect changes in our data practices or legal requirements. Updates will be posted on our website.</p>
  </>
);

const PrivacyPolicyPage = () => {
  const { t, locale } = useI18n();
  return (
    <LegalPage title={t('legal.privacy.title')} description="meta.privacy.description">
      {locale === 'el' ? <PrivacyGreek /> : <PrivacyEnglish />}
    </LegalPage>
  );
};

export default PrivacyPolicyPage;

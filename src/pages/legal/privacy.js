import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import styles from 'components/legal/legal.module.scss';

const PrivacyPolicyPage = () => {
  return (
    <LayoutDefault title="Privacy Policy">
      <Typography variant="h3">Privacy Policy</Typography>
      <span className={styles.sectionParagraph}>This Privacy Policy explains how Skippit collects, uses, and protects the personal data of our customers, website visitors, and individuals who interact with our services. We are committed to safeguarding your privacy and ensuring the security of your personal information.</span>

      <span className={styles.sectionTitle}>1. Data Collection and Usage</span>
      <span className={styles.sectionParagraph}>We may collect and process the following types of personal data:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>Contact Information: Name, email address, phone number, and postal address.</li>
        <li className={styles.sectionLi}>Identification Information: Government-issued identification (e.g., passport or ID card) for skipper and boat rental purposes.</li>
        <li className={styles.sectionLi}>Payment Information: Credit card details or other payment information for billing and payment processing.</li>
        <li className={styles.sectionLi}>Communication Data: Correspondence, customer support inquiries, and feedback.</li>
        <li className={styles.sectionLi}>Website Usage Data: Information about how you use our website, including IP addresses, browser types, and referral sources.</li>
      </ul>
      <span className={styles.sectionParagraph}>We use this information for the following purposes:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>To fulfill skipper and boat rental agreements.</li>
        <li className={styles.sectionLi}>To process payments.</li>
        <li className={styles.sectionLi}>To communicate with you about bookings, inquiries, and customer support.</li>
        <li className={styles.sectionLi}>To improve our services and website.</li>
        <li className={styles.sectionLi}>To comply with legal and regulatory obligations.</li>
      </ul>

      <span className={styles.sectionTitle}>2. Data Retention</span>
      <span className={styles.sectionParagraph}>We will retain your personal data for as long as necessary to fulfill the purposes for which it was collected or as required by applicable laws and regulations.</span>

      <span className={styles.sectionTitle}>3. Data Security</span>
      <span className={styles.sectionParagraph}>We implement appropriate technical and organizational measures to protect your personal data from unauthorized access, disclosure, alteration, or destruction.</span>

      <span className={styles.sectionTitle}>4. Sharing Personal Data</span>
      <span className={styles.sectionParagraph}>We do not sell or rent your personal data to third parties. However, we may share your data with:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>Skippers and boat crew members for rental purposes.</li>
        <li className={styles.sectionLi}>Service providers who assist us with payment processing, customer support, and website management.</li>
      </ul>

      <span className={styles.sectionTitle}>5. Cookies and Analytics</span>
      <span className={styles.sectionParagraph}>Our website may use cookies to improve user experience and collect data for analytics. You can manage cookie preferences in your browser settings.</span>

      <span className={styles.sectionTitle}>6. Your Rights</span>
      <span className={styles.sectionParagraph}>You have the following rights regarding your personal data:</span>
      <ul className={styles.sectionUl}>
        <li className={styles.sectionLi}>Access: Request access to your personal data.</li>
        <li className={styles.sectionLi}>Rectification: Request correction of inaccurate or incomplete data.</li>
        <li className={styles.sectionLi}>Erasure: Request deletion of your data under certain circumstances.</li>
        <li className={styles.sectionLi}>Data Portability: Request a copy of your data in a commonly used format.</li>
        <li className={styles.sectionLi}>Objection: Object to the processing of your data under certain circumstances.</li>
        <li className={styles.sectionLi}>Withdrawal of Consent: If we rely on your consent for processing, you may withdraw it at any time.</li>
      </ul>

      <span className={styles.sectionTitle}>7. Contact Information</span>
      <span className={styles.sectionParagraph}>If you have questions, concerns, or requests regarding your personal data or this Privacy Policy, please contact us at support@skippitravel.com.</span>

      <span className={styles.sectionTitle}>8. Changes to this Privacy Policy</span>
      <span className={styles.sectionParagraph}>We reserve the right to update this Privacy Policy to reflect changes in our data practices or legal requirements. Updates will be posted on our website.</span>
    </LayoutDefault>
  );
}

export default PrivacyPolicyPage;
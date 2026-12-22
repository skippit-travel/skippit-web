import useI18n from 'i18n/use-i18n';
import LegalPage from 'components/legal/legal-page';
import CookiesGreek from 'components/legal/cookies-greek';

const CookiesEnglish = () => (
  <>
    <p>This policy lists the cookies Skippit uses, what each one is for and how long it stays in your browser.</p>

    <h2>1. What cookies are</h2>
    <p>Cookies are small text files that a website saves in your browser. We also save a few details in your browser&apos;s own storage, which works in a similar way.</p>

    <h2>2. Cookies the website needs</h2>
    <ul>
      <li><strong>refresh_token</strong> keeps you logged in. It is deleted when you log out, or 7 days after you last used Skippit.</li>
      <li><strong>NEXT_LOCALE</strong> remembers the language you chose. It is saved only when you change the language, and stays for one year.</li>
      <li><strong>Google and X log-in:</strong> when you log in with Google or X, we save the details of that log-in in the browser tab. They are deleted when the log-in finishes or you close the tab.</li>
      <li><strong>logout</strong> is the time you last logged out. It logs you out in your other open tabs too, and stays until you clear your browser&apos;s data.</li>
    </ul>

    <h2>3. Analytics cookies</h2>
    <p>We use Google Analytics to see how visitors use the website. It saves the cookies <strong>_ga</strong> and <strong>_ga_</strong> followed by an ID when you open the website. They tell visitors apart and stay for up to two years.</p>

    <h2>4. Services from other companies</h2>
    <p>Some pages load a service from another company, which may save its own cookies or read the ones it already has in your browser:</p>
    <ul>
      <li><strong>Braintree</strong> takes your card payment on the payment page.</li>
      <li><strong>Google Maps</strong> shows the map on a yacht&apos;s page.</li>
      <li><strong>Facebook</strong> provides the Facebook button on the log-in and registration pages. It loads with the page, even if you do not use the button.</li>
    </ul>

    <h2>5. Your choices</h2>
    <p>You can block or delete cookies in your browser&apos;s settings. Without refresh_token you cannot stay logged in. The other parts of the website keep working without the analytics cookies.</p>

    <h2>6. Contact</h2>
    <p>If you have questions about cookies, please contact us at support@skippitravel.com. Our Privacy Policy explains how we handle your personal data.</p>
  </>
);

const CookiesPage = () => {
  const { t, locale } = useI18n();
  return (
    <LegalPage title={t('legal.cookies.title')} description="meta.cookies.description">
      {locale === 'el' ? <CookiesGreek /> : <CookiesEnglish />}
    </LegalPage>
  );
};

export default CookiesPage;

import styled from 'styled-components';
import Link from 'next/link';

const FooterContainer = styled.footer`
  padding: 2em;
  display: flex;
  flex-direction: row;
  align-items: top;
  width: 100%;

  .footerLinks {
    flex: 1;
    text-align: right;

    a {
      padding: 1em 0;
    }
  }

  .copyright {
    flex: 1;
  }
`;

const Footer = () => (
  <FooterContainer className="footer">
    <div className="copyright">© Skippit Ltd. 2020.</div>
    <ul className="footerLinks">
      <li>
        <Link href="/privacy">Privacy Policy</Link>
      </li>
      <li>
        <Link href="/legal">Legal</Link>
      </li>
      <li>
        <Link href="/cookies">Cookie Policy</Link>
      </li>
    </ul>
    {/* TODO: social links with their icons here */}
  </FooterContainer>
);

export default Footer;

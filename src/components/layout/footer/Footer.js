import Link from 'next/link';
import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import Grid from '@mui/material/Grid';
import ROUTES from 'utils/vars/routes';
import { Permission, PermissionShape } from 'auth';
import { LinkButton } from 'components/general/button';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import useCreateDraftSkipper from 'hooks/listings/useCreateDraftSkipper';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  padding: ${(props) => props.theme.space.small}
    ${(props) => props.theme.space.external};
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  width: 100%;
  background-color: ${(props) => props.theme.palette.primary.main};
  color: #fff;

  .footerLinks {
    flex: 1;
    text-align: center;
    ${(props) => props.theme.media.tablet`
      text-align: right;
    `}

    a {
      padding: 0.15em 0;
      display: inline-block;
      text-decoration: none;
    }
  }

  .copyright {
    flex: 1;
    text-align: center;
    ${(props) => props.theme.media.tablet`
      text-align: left;
    `}
  }

  .socials {
    padding: 1em 0;
    flex: 1;
    text-align: center;
    ${(props) => props.theme.media.tablet`
      text-align: left;
    `}
    a {
      font-size: 2em;
    }
  }
`;

const Footer = ({ isAuthenticated = false, authorities = [], className = '' }) => {
  const { t } = useI18n();
  const createDraftSkipper = useCreateDraftSkipper();
  return (
    <FooterContainer className={`footer ${className}`}>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <div className="copyright">© Skippit Ltd. 2020.</div>
          <div className="socials">
            <a href="https://www.facebook.com">
              <FacebookIcon fontSize="inherit" />
            </a>
            <a href="https://www.facebook.com">
              <InstagramIcon fontSize="inherit" />
            </a>
          </div>
        </Grid>
        <Grid item xs={12} sm={6}>
          <ul className="footerLinks">
            <li>
              <Link href="/legal/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/legal/terms">Terms & Conditions</Link>
            </li>
            <li>
              <Link href="/legal/cookies">Cookie Policy</Link>
            </li>
            {
              (!isAuthenticated || !authorities.includes(Permission.BUSINESS)) && (
                <li>
                  {isAuthenticated &&
                    <LinkButton onClick={createDraftSkipper}>
                      {t('header.become.skipper')}
                    </LinkButton>
                  }
                  {!isAuthenticated &&
                    <Link
                      passHref
                      style={{textDecoration: 'none'}}
                      href={ROUTES.REGISTER_SKIPPER}
                    >
                      {t('header.become.skipper')}
                    </Link>
                  }
                </li>
              )
            }
          </ul>
        </Grid>
      </Grid>
    </FooterContainer>
  );
}

Footer.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  authorities: PropTypes.arrayOf(PermissionShape),
  className: PropTypes.string,
};

export default Footer;

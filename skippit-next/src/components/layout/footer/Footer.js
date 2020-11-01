import React from 'react';
import Link from 'next/link';
import Grid from '@material-ui/core/Grid';
import styled from 'styled-components';

import { mediaQueries } from 'utils';

const FooterContainer = styled.footer`
  ${({ theme, ...rest }) => `
    padding: 2em;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    width: 100%;
    background-color: ${theme.palette.primary.main};
    color: #fff;

    .footerLinks {
      flex: 1;
      text-align: center;
      ${theme.breakpoints.up('sm')} {
        text-align: right;
      }

      a {
        padding: 0.15em 0;
        display: inline-block;
      }
    }

    .copyright {
      flex: 1;
      text-align: center;
      ${theme.breakpoints.up('sm')} {
        text-align: left;
      }
    }
  `}
`;

const Footer = () => (
  <FooterContainer className="footer">
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <div className="copyright">© Skippit Ltd. 2020.</div>
      </Grid>
      <Grid item xs={12} sm={6}>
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
      </Grid>
      {/* TODO: social links with their icons here */}
    </Grid>
  </FooterContainer>
);

export default Footer;

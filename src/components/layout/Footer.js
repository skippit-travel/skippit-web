import styled from 'styled-components';
import React from 'react';
import withI18n from 'hoc/with-i18n';
import { Globals, mediaQueries } from 'utils';
import { Button } from 'components/general/button';

const FooterCont = styled.footer`
    width:100%;
    height:60px;
    padding:10px 15px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    box-sizing:border-box;
    ${mediaQueries.desktop`
        width:992px;
        margin:0 auto;
	`}
`;

const Footer = ({setLocale}) => (
    <FooterCont>
        <span className="copyright">Skipper &copy; 2019</span>
        <div className="lang-switcher">
            <div className="language-links">
                <Button className="button--link" onClick={() => setLocale(Globals.LOCALES.en)}>En</Button>
                <Button className="button--link" onClick={() => setLocale(Globals.LOCALES.el)}>El</Button>
            </div>
        </div>
    </FooterCont>
);

export default withI18n(Footer);
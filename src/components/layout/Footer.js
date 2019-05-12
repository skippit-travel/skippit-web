import React from 'react';
import withI18n from 'hoc/with-i18n';
import { Globals } from 'utils';
import { Button } from 'components/general/button';

import "scss/layout/footer.scss";

const Footer = ({setLocale}) => (
    <footer className="footer">
        <span className="copyright">Skipper &copy; 2019</span>
        <div className="lang-switcher">
            <div className="language-links">
                <Button className="button--link" onClick={() => setLocale(Globals.LOCALES.en)}>En</Button>
                <Button className="button--link" onClick={() => setLocale(Globals.LOCALES.el)}>El</Button>
            </div>
        </div>
    </footer>
);

export default withI18n(Footer);
import React, { Component } from 'react';
import I18nContext from '../context/i18n-context';

const withI18n = ComponentToWrap => {
	return class I18nComponent extends Component {
		render() {
			return (
				<I18nContext.Consumer>
					{
						({locale, t, setLocale}) => <ComponentToWrap {...this.props} locale={locale} t={t} setLocale={setLocale} />
					}
				</I18nContext.Consumer>
			);
		}
	};
};

export default withI18n;
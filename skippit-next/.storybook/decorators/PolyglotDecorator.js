import React, { useState, useEffect, useCallback } from 'react';
import Polyglot from 'node-polyglot';
import { Globals } from 'utils';
import I18nContext from 'i18n/i18n-context';

const PolyglotComponent = ({ children }) => {
	const [i18n, setI18n] = useState(undefined);
	const [isLoaded, setIsLoaded] = useState(false);

	const loadLocale = useCallback(locale => {
		console.log("Loading locale: " + locale);
		import("i18n/lang/i18n." + locale + ".js").then(i18n => {

			const polyglot = new Polyglot({locale: locale, phrases: i18n.default});
			const t = polyglot.t.bind(polyglot);

			setI18n({
				locale: locale, t: t,
				setLocale: loadLocale
			});

			setIsLoaded(true);
		});
	}, []);

	useEffect(() => {
		loadLocale(Globals.LOCALES.en);
	}, [loadLocale]);

	if ( !isLoaded ) return null;
	return (
		<I18nContext.Provider value={i18n}>
			{children}
		</I18nContext.Provider>
	);
};

const PolyglotDecorator = storyFn => <PolyglotComponent>{storyFn()}</PolyglotComponent>;
export default PolyglotDecorator;

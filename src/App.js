import React, { useState, useEffect } from 'react';
import { Switch, Route } from 'react-router-dom';
import Polyglot from 'node-polyglot';
import I18nContext from 'context/i18n-context';
import { useMe } from 'context/me-context';
import { MuiThemeProvider } from "@material-ui/core/styles";
import { MuiPickersUtilsProvider } from 'material-ui-pickers';
import DateFnsUtils from '@date-io/date-fns';
import Globals from 'utils/globals';
import Theme from './theme';
import Loading from 'components/general/loading';
import LayoutCms from 'components/layout/layout-cms';
import LayoutDefault from 'components/layout/layout-default';

import 'scss/defaults.scss';
import 'scss/layout/layout.scss';

const App = () => {
	const dispatch = useMe()[1];
	const [i18nLoaded, setI18nLoaded] = useState(false);
	const [i18n, setI18n] = useState({});
	useEffect(() => {
		loadLocale(Globals.LOCALES.en);
		dispatch({type:'load'});
	}, []);

	function loadLocale(locale) {
		console.log("Loading locale: " + locale);
		import("./i18n/i18n." + locale + ".js")
			.then(i18n => {
				const polyglot = new Polyglot({locale: locale, phrases: i18n.default});
				const t = polyglot.t.bind(polyglot);
				setI18n({
					locale: locale, t: t,
					setLocale: loadLocale
				});
				setI18nLoaded(true);
			});
	}

	if ( !i18nLoaded ) return null;
	return (
		<I18nContext.Provider value={i18n}>
			<MuiThemeProvider theme={Theme}>
				<MuiPickersUtilsProvider utils={DateFnsUtils}>
					<div className="App">
						<Switch>
							<Route path="/cms" component={LayoutCms}/>
							<Route path="/" component={LayoutDefault}/>
						</Switch>
						<Loading />
					</div>
				</MuiPickersUtilsProvider>
			</MuiThemeProvider>
		</I18nContext.Provider>
	);
}

export default App;

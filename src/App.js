import React, { Component } from 'react';
import { Switch, Route } from 'react-router-dom';
import Polyglot from 'node-polyglot';
import I18nContext from 'context/i18n-context';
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

class App extends Component {

	constructor(props) {
		super(props);
		this.state = {
			i18nLoaded: false
		};
		this.loadLocale(Globals.LOCALES.en);
	}

	loadLocale = locale => {
		console.log("Loading locale: " + locale);
		import("./i18n/i18n." + locale + ".js")
			.then(i18n => {
				const polyglot = new Polyglot({locale: locale, phrases: i18n.default});
				const t = polyglot.t.bind(polyglot);
				this.setState( {
					i18n: {
						locale: locale, t: t,
						setLocale: this.loadLocale
					},
					i18nLoaded: true
				});
			});
	};

	render() {
		if ( !this.state.i18nLoaded ) return null;
		return (
			<I18nContext.Provider value={this.state.i18n}>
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
}

export default App;

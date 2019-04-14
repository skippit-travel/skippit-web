import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import { MeProvider, initialState as meInitial, reducer as meReducer } from 'context/me-context';
import { setContentTypeHeader } from 'actions/axios';
import * as serviceWorker from './serviceWorker';
import App from './App';

import 'typeface-roboto';
import './index.css';

setContentTypeHeader('application/json');

ReactDOM.render(
	<BrowserRouter>
		<MeProvider initialState={meInitial} reducer={meReducer}>
			<App />
		</MeProvider>
	</BrowserRouter>,
	document.getElementById('root')
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: http://bit.ly/CRA-PWA
serviceWorker.unregister();

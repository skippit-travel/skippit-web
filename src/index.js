import 'typeface-roboto';
import './index.css';
import React from 'react';
import ReactDOM from 'react-dom';
import thunk from 'redux-thunk';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { createStore, applyMiddleware, compose } from 'redux';
import { MeProvider, initialState as meInitial, reducer as meReducer } from 'context/me-context';
import { setContentTypeHeader } from 'actions/axios';
import * as serviceWorker from './serviceWorker';
import rootReducer from 'reducers';
import App from './App';

const store = createStore(
	rootReducer,
	compose(applyMiddleware(thunk))
);

setContentTypeHeader('application/json');

ReactDOM.render(
	<Provider store={store}>
		<BrowserRouter>
			<MeProvider initialState={meInitial} reducer={meReducer}>
				<App />
			</MeProvider>
		</BrowserRouter>
	</Provider>,
	document.getElementById('root')
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: http://bit.ly/CRA-PWA
serviceWorker.unregister();

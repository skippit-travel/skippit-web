import { combineReducers } from 'redux';
import { businessAccountTypes, licences, languages, characters, workingAreas } from 'reducers/commons';

const rootReducer = combineReducers({
	businessAccountTypes, licences, languages, characters, workingAreas
});

export default rootReducer;
import { combineReducers } from 'redux';
import { isLoading } from 'reducers/loading-reducer';
import { businessAccountTypes, licences, languages, characters, workingAreas } from 'reducers/commons';

const rootReducer = combineReducers({
	isLoading,
	businessAccountTypes, licences, languages, characters, workingAreas
});

export default rootReducer;
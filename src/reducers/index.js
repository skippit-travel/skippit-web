import { combineReducers } from 'redux';
import { licences, languages, characters, workingAreas } from 'reducers/commons';

const rootReducer = combineReducers({
	licences, languages, characters, workingAreas
});

export default rootReducer;
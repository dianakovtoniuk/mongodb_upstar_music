import { combineReducers, Reducer } from 'redux';
import { reducer as formReducer, FormStateMap } from 'redux-form';
import filterCriteriaReducer, { FilterCriteriaState } from './FilterCriteriaReducer';
import ArtistsReducer, { ArtistsState } from './ArtistsReducer';
import ErrorReducer from './ErrorReducer';
import SelectionReducer from './SelectionReducer';
import { ArtistId } from '../../database/types';

export interface AppState {
  form: FormStateMap;
  filterCriteria: FilterCriteriaState;
  artists: ArtistsState;
  errors: string;
  selection: ArtistId[];
}

export default combineReducers<AppState>({
  form: formReducer as Reducer<FormStateMap>,
  filterCriteria: filterCriteriaReducer as Reducer<FilterCriteriaState>,
  artists: ArtistsReducer as Reducer<ArtistsState>,
  errors: ErrorReducer as Reducer<string>,
  selection: SelectionReducer as Reducer<ArtistId[]>
});

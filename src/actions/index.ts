import _ from 'lodash';
import { Action } from 'redux';
import { hashHistory } from 'react-router';
import {
  SET_AGE_RANGE,
  SET_YEARS_ACTIVE_RANGE,
  SEARCH_ARTISTS,
  FIND_ARTIST,
  RESET_ARTIST,
  CREATE_ERROR,
  CLEAR_ERROR,
  DESELECT_ARTIST,
  SELECT_ARTIST,
  RESET_SELECTION,
  ResetArtistAction,
  ClearErrorAction,
  SelectArtistAction,
  DeselectArtistAction
} from './types';
import { AppState } from '../reducers';
import {
  ArtistId,
  ArtistProps,
  Range,
  SearchCriteria,
  SearchFormValues,
  SearchResult
} from '../../database/types';

import GetAgeRange from '../../database/queries/GetAgeRange';
import GetYearsActiveRange from '../../database/queries/GetYearsActiveRange';
import SearchArtists from '../../database/queries/SearchArtists';
import FindArtist from '../../database/queries/FindArtist';
import CreateArtist from '../../database/queries/CreateArtist';
import EditArtist from '../../database/queries/EditArtist';
import DeleteArtist from '../../database/queries/DeleteArtist';
import SetRetired from '../../database/queries/SetRetired';
import SetNotRetired from '../../database/queries/SetNotRetired';

interface ThunkDispatch {
  <A extends Action>(action: A): A;
  <R>(thunk: Thunk<R>): R;
}

type Thunk<R> = (dispatch: ThunkDispatch, getState: () => AppState) => R;

export const resetArtist = (): ResetArtistAction => {
  return { type: RESET_ARTIST };
};

export const clearError = (): ClearErrorAction => {
  return { type: CLEAR_ERROR };
};

export const selectArtist = (id: ArtistId): SelectArtistAction => {
  return { type: SELECT_ARTIST, payload: id };
};

export const deselectArtist = (id: ArtistId): DeselectArtistAction => {
  return { type: DESELECT_ARTIST, payload: id };
};

export const setRetired = (ids: ArtistId[]): Thunk<Promise<void>> => (dispatch, getState) =>
  SetRetiredProxy(ids.map(id => id.toString()))
    .then(() => dispatch({ type: RESET_SELECTION }))
    .then(() => refreshSearch(dispatch, getState));

export const setNotRetired = (ids: ArtistId[]): Thunk<Promise<void>> => (dispatch, getState) =>
  SetNotRetiredProxy(ids.map(id => id.toString()))
    .then(() => dispatch({ type: RESET_SELECTION }))
    .then(() => refreshSearch(dispatch, getState));

export const setAgeRange = (): Thunk<Promise<void>> => dispatch =>
  GetAgeRangeProxy()
    .then(result => {
      dispatch({ type: SET_AGE_RANGE, payload: result });
    });

export const setYearsActiveRange = (): Thunk<Promise<void>> => dispatch =>
  GetYearsActiveRangeProxy()
    .then(result => {
      dispatch({ type: SET_YEARS_ACTIVE_RANGE, payload: result });
    });

export const searchArtists = (
  criteria: SearchFormValues,
  offset?: number,
  limit?: number
): Thunk<Promise<void>> => dispatch =>
  SearchArtistsProxy(criteria, offset, limit)
    .then(result => {
      dispatch({ type: SEARCH_ARTISTS, payload: result });
    });

export const findArtist = (id: ArtistId): Thunk<Promise<void>> => dispatch =>
  FindArtistProxy(id)
    .then(artist => {
      dispatch({ type: FIND_ARTIST, payload: artist });
    });

export const createArtist = (props: ArtistProps): Thunk<Promise<void>> => dispatch =>
  CreateArtistProxy(props)
    .then(artist => {
      hashHistory.push(`artists/${artist.id}`);
    })
    .catch(error => {
      console.log(error);
      dispatch({ type: CREATE_ERROR, payload: error });
    });

export const editArtist = (id: ArtistId, props: ArtistProps): Thunk<Promise<void>> => dispatch =>
  EditArtistProxy(id, props)
    .then(() => hashHistory.push(`artists/${id}`))
    .catch(error => {
      console.log(error);
      dispatch({ type: CREATE_ERROR, payload: error });
    });

export const deleteArtist = (id: ArtistId): Thunk<Promise<void>> => dispatch =>
  DeleteArtistProxy(id)
    .then(() => hashHistory.push('/'))
    .catch(error => {
      console.log(error);
      dispatch({ type: CREATE_ERROR, payload: error });
    });


//
// Faux Proxies

const GetAgeRangeProxy = (): Promise<Range> => {
  const result = GetAgeRange();
  if (!result || !result.then) {
    return new Promise<Range>(() => {});
  }
  return result;
};

const GetYearsActiveRangeProxy = (): Promise<Range> => {
  const result = GetYearsActiveRange();
  if (!result || !result.then) {
    return new Promise<Range>(() => {});
  }
  return result;
};

const SearchArtistsProxy = (
  criteria: SearchFormValues,
  offset?: number,
  limit?: number
): Promise<SearchResult> => {
  const result = SearchArtists(
    _.omit(criteria, 'sort') as SearchCriteria,
    criteria.sort,
    offset,
    limit
  );
  if (!result || !result.then) {
    return new Promise<SearchResult>(() => {});
  }
  return result;
};

const FindArtistProxy = (id: ArtistId) => {
  const result = FindArtist(id);
  if (!result || !result.then) {
    return new Promise<null>(() => {});
  }
  return result;
};

const CreateArtistProxy = (props: ArtistProps) => {
  const result = CreateArtist(props);
  if (!result || !result.then) {
    return new Promise<never>(() => {});
  }
  return result;
};

const EditArtistProxy = (id: ArtistId, props: ArtistProps) => {
  const result = EditArtist(id, props);
  if (!result || !result.then) {
    return new Promise<never>(() => {});
  }
  return result;
};

const DeleteArtistProxy = (id: ArtistId) => {
  const result = DeleteArtist(id);
  if (!result || !result.then) {
    return new Promise<never>(() => {});
  }
  return result;
};

const SetRetiredProxy = (_ids: string[]) => {
  const result = SetRetired(_ids);
  if (!result || !result.then) {
    return new Promise<never>(() => {});
  }
  return result;
};

const SetNotRetiredProxy = (_ids: string[]) => {
  const result = SetNotRetired(_ids);
  if (!result || !result.then) {
    return new Promise<never>(() => {});
  }
  return result;
};

//
// Helpers

const refreshSearch = (dispatch: ThunkDispatch, getState: () => AppState) => {
  const { artists: { offset, limit } } = getState();
  const criteria = getState().form.filters.values as SearchFormValues;

  dispatch(searchArtists({ name: '', ...criteria }, offset, limit));
};

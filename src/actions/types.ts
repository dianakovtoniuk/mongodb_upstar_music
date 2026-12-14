import { Artist, Range, SearchResult, ArtistId } from '../../database/types';

export const SET_AGE_RANGE = 'set_age_range';
export const SET_YEARS_ACTIVE_RANGE = 'SET_YEARS_ACTIVE_RANGE';
export const SEARCH_ARTISTS = 'SEARCH_ARTISTS';
export const FIND_ARTIST = 'FIND_ARTIST';
export const RESET_ARTIST = 'RESET_ARTIST';
export const CREATE_ERROR = 'CREATE_ERROR';
export const CLEAR_ERROR = 'CLEAR_ERROR';
export const SELECT_ARTIST = 'SELECT_ARTIST';
export const DESELECT_ARTIST = 'DESELECT_ARTIST';
export const RESET_SELECTION = 'RESET_SELECTION';

export interface SetAgeRangeAction {
  type: typeof SET_AGE_RANGE;
  payload: Range;
}

export interface SetYearsActiveRangeAction {
  type: typeof SET_YEARS_ACTIVE_RANGE;
  payload: Range;
}

export interface SearchArtistsAction {
  type: typeof SEARCH_ARTISTS;
  payload: SearchResult;
}

export interface FindArtistAction {
  type: typeof FIND_ARTIST;
  payload: Artist | null;
}

export interface ResetArtistAction {
  type: typeof RESET_ARTIST;
}

export interface CreateErrorAction {
  type: typeof CREATE_ERROR;
  payload: Error;
}

export interface ClearErrorAction {
  type: typeof CLEAR_ERROR;
}

export interface SelectArtistAction {
  type: typeof SELECT_ARTIST;
  payload: ArtistId;
}

export interface DeselectArtistAction {
  type: typeof DESELECT_ARTIST;
  payload: ArtistId;
}

export interface ResetSelectionAction {
  type: typeof RESET_SELECTION;
}

export type AppAction =
  | SetAgeRangeAction
  | SetYearsActiveRangeAction
  | SearchArtistsAction
  | FindArtistAction
  | ResetArtistAction
  | CreateErrorAction
  | ClearErrorAction
  | SelectArtistAction
  | DeselectArtistAction
  | ResetSelectionAction;

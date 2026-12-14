import {
  SEARCH_ARTISTS,
  FIND_ARTIST,
  RESET_ARTIST,
  AppAction
} from '../actions/types';
import { Artist } from '../../database/types';

export interface ArtistsState {
  all: Artist[];
  offset: number;
  limit: number;
  count?: number;
  artist?: Artist | null;
}

const INITIAL_STATE: ArtistsState = {
  all: [],
  offset: 0,
  limit: 20
};

export default (state: ArtistsState = INITIAL_STATE, action: AppAction): ArtistsState => {
  switch (action.type) {
    case SEARCH_ARTISTS:
      return action.payload;
    case FIND_ARTIST:
      return { ...state, artist: action.payload };
    case RESET_ARTIST:
      return { ...state, artist: null };
    default:
      return state;
  }
};

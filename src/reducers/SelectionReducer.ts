import _ from 'lodash';
import {
  SELECT_ARTIST,
  DESELECT_ARTIST,
  RESET_SELECTION,
  AppAction
} from '../actions/types';
import { ArtistId } from '../../database/types';

export default (state: ArtistId[] = [], action: AppAction): ArtistId[] => {
  switch (action.type) {
    case SELECT_ARTIST:
      return [...state, action.payload];
    case DESELECT_ARTIST:
      return _.without(state, action.payload);
    case RESET_SELECTION:
      return [];
    default:
      return state;
  }
};

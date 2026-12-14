import {
  CREATE_ERROR,
  CLEAR_ERROR,
  AppAction
} from '../actions/types';

export default (state: string = '', action: AppAction): string => {
  switch (action.type) {
    case CREATE_ERROR:
      return 'There was an error inserting this record';
    case CLEAR_ERROR:
      return '';
    default:
      return state;
  }
};

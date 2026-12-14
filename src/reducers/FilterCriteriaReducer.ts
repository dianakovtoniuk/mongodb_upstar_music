import {
  SET_AGE_RANGE,
  SET_YEARS_ACTIVE_RANGE,
  AppAction
} from '../actions/types';
import { Range } from '../../database/types';

export interface FilterCriteriaState {
  age: Range;
  yearsActive?: Range;
}

const INITIAL_STATE: FilterCriteriaState = {
  age: { min: 0, max: 100 }
};

export default (
  state: FilterCriteriaState = INITIAL_STATE,
  action: AppAction
): FilterCriteriaState => {
  switch (action.type) {
    case SET_AGE_RANGE:
      return { ...state, age: action.payload };
    case SET_YEARS_ACTIVE_RANGE:
      return { ...state, yearsActive: action.payload };
    default:
      return state;
  }
};

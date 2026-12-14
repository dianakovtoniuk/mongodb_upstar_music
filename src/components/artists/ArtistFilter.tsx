import React, { Component } from 'react';
import { Field, reduxForm, FormProps, StrictFormProps } from 'redux-form';
import { connect } from 'react-redux';
import { Range } from '../filters';
import * as actions from '../../actions';
import { AppState } from '../../reducers';
import { Range as RangeValue, SearchFormValues } from '../../../database/types';

interface TextField {
  label: string;
  prop: string;
}

const TEXT_FIELDS: TextField[] = [
  { label: 'Name', prop: 'name' }
];

interface StateProps {
  yearsActive?: RangeValue;
  ageRange: RangeValue;
  filters?: SearchFormValues;
}

interface DispatchProps {
  searchArtists(criteria: SearchFormValues, offset?: number, limit?: number): void;
  setAgeRange(): void;
  setYearsActiveRange(): void;
}

type Props = StateProps & DispatchProps & FormProps<SearchFormValues, StateProps & DispatchProps, any>;

class ArtistFilter extends Component<Props, {}> {
  componentWillMount() {
    if (this.props.filters) {
      this.props.searchArtists({
        name: '',
        ...this.props.filters
      });
    } else {
      this.props.searchArtists({
        name: '',
        sort: 'name'
      });
    }
  }

  componentDidMount() {
    this.props.setAgeRange();
    this.props.setYearsActiveRange();
  }

  handleSubmit(formProps: SearchFormValues) {
    this.props.searchArtists({
      name: '',
      ...formProps
    });
  }

  renderInputs() {
    return TEXT_FIELDS.map(({ label, prop }) =>
      <div className="input-field" key={prop}>
        <Field
          placeholder={label}
          id={prop}
          name={prop}
          component="input"
          type="text"
        />
      </div>
    );
  }

  render() {
    const handleSubmit = this.props.handleSubmit as StrictFormProps<SearchFormValues, StateProps & DispatchProps, any>['handleSubmit'];

    return (
      <div className="card blue-grey darken-1 row">
        <div className="card-content white-text">
          <form onSubmit={handleSubmit(this.handleSubmit.bind(this))}>
            <div className="center-align card-title">
              Search
            </div>

            {this.renderInputs()}

            <div className="input-field">
              <Field
                id="age"
                label="Age"
                component={Range}
                type="text"
                name="age"
                range={this.props.ageRange}
              />
            </div>

            <div className="input-field">
              <Field
                id="years-active"
                label="Years Active"
                component={Range}
                type="text"
                name="yearsActive"
                range={this.props.yearsActive}
              />
            </div>

            <div>
              <label className="select" htmlFor="sort">Sort By</label>
              <Field id="sort" name="sort" component="select">
                <option value="name">Name</option>
                <option value="age">Age</option>
                <option value="yearsActive">Years Active</option>
              </Field>
            </div>

            <div className="center-align">
              <button className="btn">Submit</button>
            </div>
          </form>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state: AppState): StateProps => {
  const { filterCriteria } = state;

  return {
    yearsActive: filterCriteria.yearsActive,
    ageRange: filterCriteria.age,
    filters: state.form.filters && state.form.filters.values as SearchFormValues | undefined
  };
};

export default connect<StateProps, DispatchProps, {}>(mapStateToProps, actions)(reduxForm<SearchFormValues, StateProps & DispatchProps>({
  destroyOnUnmount: false,
  form: 'filters',
  initialValues: { sort: 'name' }
})(ArtistFilter));

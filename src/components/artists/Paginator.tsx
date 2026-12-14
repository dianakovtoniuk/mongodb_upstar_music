import React, { Component } from 'react';
import { connect } from 'react-redux';
import { FormStateMap } from 'redux-form';
import * as actions from '../../actions';
import { AppState } from '../../reducers';
import { SearchFormValues } from '../../../database/types';

interface StateProps {
  limit: number;
  offset: number;
  count: number;
  form: FormStateMap;
}

interface DispatchProps {
  searchArtists(criteria: SearchFormValues, offset?: number, limit?: number): void;
}

type Props = StateProps & DispatchProps;

class Paginator extends Component<Props, {}> {
  back() {
    const { offset, limit, form: { filters: { values } } } = this.props;

    if (offset === 0 ) { return; }

    this.props.searchArtists(values as SearchFormValues, offset - 10, limit);
  }

  advance() {
    const { offset, limit, count, form: { filters: { values } } } = this.props;

    if ((offset + limit) > count) { return; }

    this.props.searchArtists(values as SearchFormValues, offset + 10, limit);
  }

  left() {
    return (
      <li className={this.props.offset === 0 ? 'disabled' : ''}>
        <a onClick={this.back.bind(this)}>
          <i className="material-icons">chevron_left</i>
        </a>
      </li>
    );
  }

  right() {
    const { offset, limit, count } = this.props;

    const end = ((offset + limit) >= count) ? true : false;

    return (
      <li className={end ? 'disabled' : ''}>
        <a onClick={this.advance.bind(this)}>
          <i className="material-icons">chevron_right</i>
        </a>
      </li>
    );
  }

  render() {
    return (
      <div className="center-align">
        <ul className="pagination">
          {this.left()}
          <li><a>Page {this.props.offset / 10 + 1}</a></li>
          {this.right()}
        </ul>
        {this.props.count} Records Found
      </div>
    );
  }
}

const mapStateToProps = ({ artists, form }: AppState): StateProps => {
  const { limit, offset, count } = artists;

  return { limit, offset, count: count || 0, form };
};

export default connect<StateProps, DispatchProps, {}>(mapStateToProps, actions)(Paginator);

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { reduxForm, Field, FormProps, StrictFormProps } from 'redux-form';
import * as actions from '../../actions';
import { AppState } from '../../reducers';
import { ArtistProps } from '../../../database/types';

interface StateProps {
  errorMessage: string;
}

interface DispatchProps {
  clearError(): void;
  createArtist(props: ArtistProps): void;
}

type Props = StateProps & DispatchProps & FormProps<ArtistProps, StateProps & DispatchProps, any>;

class ArtistCreate extends Component<Props, {}> {
  componentWillUnmount() {
    this.props.clearError();
  }

  onSubmit(formProps: ArtistProps) {
    this.props.createArtist(formProps);
  }

  render() {
    const handleSubmit = this.props.handleSubmit as StrictFormProps<ArtistProps, StateProps & DispatchProps, any>['handleSubmit'];

    return (
      <form onSubmit={handleSubmit(this.onSubmit.bind(this))}>
        <div className="input-field">
          <Field name="name" component="input" placeholder="Name" />
        </div>
        <div className="input-field">
          <Field name="age" component="input" placeholder="Age" />
        </div>
        <div className="input-field">
          <Field name="yearsActive" component="input" placeholder="Years Active" />
        </div>
        <div className="input-field">
          <Field name="genre" component="input" placeholder="Genre" />
        </div>
        <div className="has-error">
          {this.props.errorMessage}
        </div>
        <button className="btn">Submit</button>
      </form>
    );
  }
}

const mapStateToProps = (state: AppState): StateProps => {
  return {
    errorMessage: state.errors
  };
};

export default connect<StateProps, DispatchProps, {}>(mapStateToProps, actions)(reduxForm<ArtistProps, StateProps & DispatchProps>({
  form: 'create'
})(ArtistCreate));

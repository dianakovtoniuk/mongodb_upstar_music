import React, { Component } from 'react';
import Slider from 'react-input-range';
import { Range as RangeValue } from '../../../database/types';

interface RangeProps {
  input: {
    value: any;
    onChange(values: RangeValue | number): void;
  };
  label?: string;
  range: RangeValue;
}

class Range extends Component<RangeProps, {}> {
  static defaultProps = {
    range: { min: 0, max: 100 }
  };

  onChange(component: Component<any, any>, values: RangeValue | number) {
    const { input: { onChange } } = this.props;

    onChange(values);
  }

  render() {
    const { input: { value } } = this.props;

    return (
      <div className="range-slider">
        <label>{this.props.label}</label>
        <Slider
          onChange={this.onChange.bind(this)}
          minValue={parseInt(String(this.props.range.min), 10)}
          maxValue={parseInt(String(this.props.range.max), 10)}
          value={value || this.props.range}
        />
      </div>
    );
  }
}

export { Range };

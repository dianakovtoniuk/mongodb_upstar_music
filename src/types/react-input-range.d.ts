declare module 'react-input-range' {
  import * as React from 'react';

  interface RangeValue {
    min: number;
    max: number;
  }

  interface InputRangeProps {
    onChange?: (component: React.Component<InputRangeProps, {}>, values: RangeValue | number) => void;
    minValue?: number;
    maxValue?: number;
    value?: RangeValue | number;
  }

  export default class InputRange extends React.Component<InputRangeProps, {}> {}
}

import { Component } from 'react';
interface CounterProps {
}
interface CounterState {
    count: number;
}
declare class Counter extends Component<CounterProps, CounterState> {
    state: CounterState;
    increment: () => void;
    render(): import("react/jsx-runtime").JSX.Element;
}
export default Counter;
//# sourceMappingURL=Counter.d.ts.map
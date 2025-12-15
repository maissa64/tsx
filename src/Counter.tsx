// Import React and Component type
import React, { Component } from 'react';

// Step 1: Define an interface for Props
// This component does not receive props, so we use an empty object
interface CounterProps {}

// Step 2: Define an interface for State
// This tells TypeScript what the state looks like
interface CounterState {
  count: number;
}

// Step 3: Extend Component with Props and State types
class Counter extends Component<CounterProps, CounterState> {
  
  // Step 4: Initialize the state with the correct type
  state: CounterState = {
    count: 0
  };

  // Step 5: Method automatically inferred as returning void
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // Step 6: Render method returns JSX
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Step 7: Export the component
export default Counter;

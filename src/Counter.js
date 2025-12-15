import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
// Import React and Component type
import React, { Component } from 'react';
// Step 3: Extend Component with Props and State types
class Counter extends Component {
    // Step 4: Initialize the state with the correct type
    state = {
        count: 0
    };
    // Step 5: Method automatically inferred as returning void
    increment = () => {
        this.setState({ count: this.state.count + 1 });
    };
    // Step 6: Render method returns JSX
    render() {
        return (_jsxs("div", { children: [_jsxs("p", { children: ["Count: ", this.state.count] }), _jsx("button", { onClick: this.increment, children: "Increment" })] }));
    }
}
// Step 7: Export the component
export default Counter;
//# sourceMappingURL=Counter.js.map
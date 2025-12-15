import { jsxs as _jsxs } from "react/jsx-runtime";
// Import React to use JSX and React types
import React from 'react';
// Step 2: Type the functional component using React.FC
// React.FC automatically includes children typing
const Greeting = ({ name }) => {
    return _jsxs("div", { children: ["Hello, ", name, "!"] });
};
// Step 3: Export the component
export default Greeting;
//# sourceMappingURL=Greeting.js.map
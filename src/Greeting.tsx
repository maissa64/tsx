// Import React to use JSX and React types
import React from 'react';

// Step 1: Define an interface for component props
// This tells TypeScript that "name" must be a string
interface GreetingProps {
  name: string;
}

// Step 2: Type the functional component using React.FC
// React.FC automatically includes children typing
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

// Step 3: Export the component
export default Greeting;

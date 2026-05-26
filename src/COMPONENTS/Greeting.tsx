// Greeting.tsx

// Import React so we can create React components
import React from 'react';

// Define the props this component will receive
// In TypeScript, we define what kind of props the component expects
interface GreetingProps {
  name: string;  // The component expects a 'name' prop that is a string
}

// Create a functional component called Greeting
// It receives props (in this case, the 'name' prop)
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Return JSX (HTML-like syntax that React understands)
  return (
    <div className="text-blue-600 text-xl font-bold">
      Hello, {name}! 👋
    </div>
  );
};

// Export the component so we can use it in other files
export default Greeting;
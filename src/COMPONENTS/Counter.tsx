// Counter.tsx

import React, { Component } from 'react';

// Define the props this component will receive (empty in this case)
interface CounterProps {
  // We could add props here if needed
}

// Define the shape of our component's state
interface CounterState {
  count: number;  // Our component will track a count number
}

// Create a class component called Counter
class Counter extends Component<CounterProps, CounterState> {
  // Constructor runs when the component is created
  constructor(props: CounterProps) {
    super(props);
    
    // Initialize the state with count starting at 0
    this.state = {
      count: 0
    };
  }

  // Method to increase the count by 1
  // Using arrow function to automatically bind 'this'
  increment = () => {
    // setState tells React to update the state and re-render
    this.setState({
      count: this.state.count + 1
    });
  };

  // Method to reset the count to 0
  reset = () => {
    this.setState({
      count: 0
    });
  };

  // render() method is required in class components
  // It returns the JSX that will be displayed
  render() {
    return (
      <div className="p-6 bg-gray-100 rounded-lg shadow-md max-w-md mx-auto mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Counter App</h2>
        
        {/* Display the current count value */}
        <p className="text-lg mb-4">
          Count: <span className="font-bold text-blue-600">{this.state.count}</span>
        </p>
        
        {/* Button to increase count - calls increment method when clicked */}
        <button
          onClick={this.increment}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mr-2"
        >
          Increment ➕
        </button>
        
        {/* Button to reset count */}
        <button
          onClick={this.reset}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Reset 🔄
        </button>
        
        {/* Display a message when count reaches certain values */}
        {this.state.count >= 10 && (
          <p className="mt-4 text-green-600 font-bold">
            Great job! You've reached 10+ clicks! 🎉
          </p>
        )}
      </div>
    );
  }
}

// Export the component
export default Counter;
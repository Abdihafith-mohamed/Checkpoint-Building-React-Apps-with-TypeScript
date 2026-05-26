import Greeting from './COMPONENTS/Greeting';    
import Counter from './COMPONENTS/Counter';     

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-8">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to My React App
        </h1>
        <p className="text-gray-600">
          Learning React with TypeScript and Tailwind CSS
        </p>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* Section 1: Greeting Component */}
        <section className="mb-10 p-6 bg-white rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            1. Greeting Component
          </h2>
          <p className="text-gray-600 mb-4">
            This component accepts a "name" prop and displays a greeting.
          </p>
          
          {/* Using Greeting component with different names */}
          <div className="flex flex-wrap gap-4">
            <Greeting name="Alice" />
            <Greeting name="Bob" />
            <Greeting name="Charlie" />
          </div>
        </section>

        {/* Section 2: Counter Component */}
        <section className="p-6 bg-white rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            2. Counter Component
          </h2>
          <p className="text-gray-600 mb-4">
            This is a class component with state. Click the button to increase the count!
          </p>
          
          {/* Using Counter component */}
          <Counter />
        </section>

        {/* Explanation Section */}
        <div className="mt-10 p-6 bg-blue-50 rounded-xl border border-blue-200">
          <h3 className="text-xl font-bold text-blue-800 mb-3"> What You're Learning:</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li><strong>Functional Components:</strong> Simple components that receive props and return JSX</li>
            <li><strong>Class Components:</strong> Components with state and lifecycle methods</li>
            <li><strong>Props:</strong> Passing data from parent to child components</li>
            <li><strong>State:</strong> Managing internal component data that can change</li>
            <li><strong>Event Handling:</strong> Responding to user interactions (clicks)</li>
            <li><strong>Tailwind CSS:</strong> Styling with utility classes</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;
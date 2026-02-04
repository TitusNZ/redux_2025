import Header from './components/Layout/Header';
import Counter from './features/counter/Counter';
import TodoList from './features/todos/TodoList';
import * as layoutStyles from './components/Layout/layout.css';

/**
 * App Component
 * 
 * The root component that composes all features.
 * Demonstrates how Redux-connected components work together.
 */
function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className={layoutStyles.main}>
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Learn <span className="text-gradient">Redux</span> by Example
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            This demo showcases Redux Toolkit with React 18. Explore the Counter 
            for basic state management and the Todo List for async operations.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Counter Feature */}
          <section>
            <div className="mb-4">
              <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-100 rounded-full">
                Basic Example
              </span>
            </div>
            <Counter />
          </section>
          
          {/* Todo List Feature */}
          <section>
            <div className="mb-4">
              <span className="inline-block px-3 py-1 text-xs font-semibold text-accent-600 bg-purple-100 rounded-full">
                Async Thunks
              </span>
            </div>
            <TodoList />
          </section>
        </div>
        
        {/* Redux Concepts Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Redux Core Concepts
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ConceptCard 
              title="Store" 
              description="Single source of truth for app state"
              color="primary"
            />
            <ConceptCard 
              title="Actions" 
              description="Plain objects describing state changes"
              color="accent"
            />
            <ConceptCard 
              title="Reducers" 
              description="Pure functions that update state"
              color="primary"
            />
            <ConceptCard 
              title="Dispatch" 
              description="Method to trigger state updates"
              color="accent"
            />
          </div>
        </div>
      </main>
      
      <footer className={layoutStyles.footer}>
        <p>
          Built with React 18, Redux Toolkit, Webpack 5, and{' '}
          <a 
            href="https://vanilla-extract.style/" 
            target="_blank" 
            rel="noopener noreferrer"
            className={layoutStyles.footerLink}
          >
            Vanilla Extract
          </a>
          {' + '}
          <a 
            href="https://tailwindcss.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className={layoutStyles.footerLink}
          >
            Tailwind CSS
          </a>
        </p>
      </footer>
    </div>
  );
}

/**
 * ConceptCard Component
 * 
 * A small card displaying a Redux concept.
 * Uses Tailwind utility classes for styling.
 */
function ConceptCard({ title, description, color }) {
  const colorClasses = color === 'primary' 
    ? 'border-primary-200 bg-primary-50'
    : 'border-purple-200 bg-purple-50';
  
  const titleColor = color === 'primary'
    ? 'text-primary-700'
    : 'text-accent-700';

  return (
    <div className={`p-4 rounded-lg border-2 ${colorClasses}`}>
      <h3 className={`font-semibold ${titleColor} mb-1`}>{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

export default App;

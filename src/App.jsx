import { useAppSelector } from './app/hooks';
import { selectTheme } from './features/theme/themeSlice';
import { lightTheme, darkTheme } from './styles/theme.css';
import Header from './components/Layout/Header';
import Counter from './features/counter/Counter';
import TodoList from './features/todos/TodoList';
import * as layoutStyles from './components/Layout/layout.css';

/**
 * App Component
 * 
 * The root component that composes all features.
 * Demonstrates how Redux-connected components work together.
 * Applies theme class based on Redux state.
 */
function App() {
  // Get current theme from Redux store
  const theme = useAppSelector(selectTheme);
  const themeClass = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <div className={`${themeClass} ${layoutStyles.appContainer}`}>
      <Header />
      
      <main className={layoutStyles.main}>
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className={layoutStyles.pageTitle}>
            Learn <span className={layoutStyles.gradientText}>Redux</span> by Example
          </h1>
          <p className={layoutStyles.pageSubtitle}>
            This demo showcases Redux Toolkit with React 18. Explore the Counter 
            for basic state management and the Todo List for async operations.
            Try the <strong>theme toggle</strong> to see Redux managing UI preferences!
          </p>
        </div>
        
        {/* Features Grid */}
        <div className={layoutStyles.featuresGrid}>
          {/* Counter Feature */}
          <section>
            <div className="mb-4">
              <span className={layoutStyles.featureBadge}>
                Basic Example
              </span>
            </div>
            <Counter />
          </section>
          
          {/* Todo List Feature */}
          <section>
            <div className="mb-4">
              <span className={layoutStyles.featureBadgeAccent}>
                Async Thunks
              </span>
            </div>
            <TodoList />
          </section>
        </div>
        
        {/* Redux Concepts Section */}
        <div className={layoutStyles.conceptsSection}>
          <h2 className={layoutStyles.conceptsTitle}>
            Redux Core Concepts
          </h2>
          <div className={layoutStyles.conceptsGrid}>
            <ConceptCard 
              title="Store" 
              description="Single source of truth for app state"
              variant="primary"
            />
            <ConceptCard 
              title="Actions" 
              description="Plain objects describing state changes"
              variant="accent"
            />
            <ConceptCard 
              title="Reducers" 
              description="Pure functions that update state"
              variant="primary"
            />
            <ConceptCard 
              title="Dispatch" 
              description="Method to trigger state updates"
              variant="accent"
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
 */
function ConceptCard({ title, description, variant }) {
  const cardClass = variant === 'primary' 
    ? layoutStyles.conceptCardPrimary 
    : layoutStyles.conceptCardAccent;

  return (
    <div className={cardClass}>
      <h3 className={layoutStyles.conceptCardTitle}>{title}</h3>
      <p className={layoutStyles.conceptCardDescription}>{description}</p>
    </div>
  );
}

export default App;

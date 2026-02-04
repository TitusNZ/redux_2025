import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './app/store';
import App from './App';
import './styles/global.css';

/**
 * Application Entry Point
 * 
 * This is where we:
 * 1. Create the React root using createRoot (React 18 API)
 * 2. Wrap the app with Redux Provider to make the store available
 * 3. Import global styles (Tailwind + custom CSS)
 * 
 * The Provider component makes the Redux store available to any
 * nested components that need to access the Redux state.
 */

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);

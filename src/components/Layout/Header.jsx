import ThemeToggle from '../../features/theme/ThemeToggle';
import * as styles from './layout.css';

/**
 * Header Component
 * 
 * Application header with logo, navigation, and theme toggle.
 * Uses Vanilla Extract for component-specific styles.
 */
export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        {/* Logo */}
        <div className={styles.logo}>
          <span className={styles.logoIcon}>R</span>
          <span>Redux Demo</span>
        </div>
        
        {/* Navigation */}
        <nav className={styles.nav}>
          <a 
            href="https://redux-toolkit.js.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.navLink}
          >
            Redux Toolkit
          </a>
          <a 
            href="https://react-redux.js.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.navLink}
          >
            React-Redux
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.navLink}
          >
            GitHub
          </a>
          
          {/* Theme Toggle */}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
};

export default Header;

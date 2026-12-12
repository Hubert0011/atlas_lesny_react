import { useState } from 'react';
import Navigation from './Navigation';

export default function Header({ activeTab, setActiveTab, theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const handleLogoClick = (e) => {
    e.preventDefault();
    setActiveTab('home');
    closeMenu();
  };

  const iconPath = theme === 'dark' ? 'assets/icons/dark-mode.svg' : 'assets/icons/light-mode.svg';

  return (
    <header className="main-header">
      <div className="container header-container">
        <a href="#home" className="logo" onClick={handleLogoClick}>
          Strona główna
        </a>

        <button
          id="theme-toggle"
          className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label="Zmień motyw"
        >
          <img src={iconPath} alt="Przełącz motyw" className="theme-icon" />
        </button>

        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Otwórz menu"
          aria-expanded={isMenuOpen}
        >
          <span className="hamburger-box">
            <span className="hamburger-inner"></span>
          </span>
        </button>

        <Navigation
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isMenuOpen={isMenuOpen}
          closeMenu={closeMenu}
        />
      </div>
    </header>
  );
}
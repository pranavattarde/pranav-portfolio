import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';
import './MobileNavigation.css';

/**
 * MobileNavigation - Standard top navbar for mobile devices
 * - Fixed top position
 * - Hamburger menu
 * - Slide-down menu overlay
 */
export default function MobileNavigation() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    const getLinkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

    return (
        <>
            {/* Top navbar */}
            <nav className="mobile-nav">
                <div className="mobile-nav-container">
                    {/* Logo/Home link */}
                    <NavLink to="/" className="mobile-nav-logo" onClick={closeMenu}>
                        PA
                    </NavLink>

                    {/* Hamburger button */}
                    <button
                        className={`hamburger ${isMenuOpen ? 'open' : ''}`}
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                        aria-expanded={isMenuOpen}
                    >
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                        <span className="hamburger-line"></span>
                    </button>
                </div>
            </nav>

            {/* Menu overlay - slides down */}
            <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
                <div className="mobile-menu-content">
                    <nav className="mobile-menu-nav">
                        <NavLink to="/" className={getLinkClass} onClick={closeMenu}>
                            Home
                        </NavLink>
                        <NavLink to="/work" className={getLinkClass} onClick={closeMenu}>
                            Work
                        </NavLink>
                        <NavLink to="/about" className={getLinkClass} onClick={closeMenu}>
                            About
                        </NavLink>
                        <NavLink to="/contact" className={getLinkClass} onClick={closeMenu}>
                            Contact
                        </NavLink>
                        {/* Experience link - uncomment when enabled */}
                        {/* <NavLink to="/experience" className={getLinkClass} onClick={closeMenu}>
              Experience
            </NavLink> */}
                    </nav>

                    {/* Theme toggle in menu */}
                    <div className="mobile-menu-footer">
                        <ThemeToggle />
                    </div>
                </div>
            </div>

            {/* Backdrop - closes menu on click */}
            {isMenuOpen && (
                <div className="mobile-menu-backdrop" onClick={closeMenu}></div>
            )}
        </>
    );
}

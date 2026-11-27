import { useState, useCallback, useEffect, useRef } from 'react';
import styles from './Sidebar.module.css';

const views = ['Dashboard', 'Sales', 'Transactions'];

const viewIcons = {
  Dashboard: (
    <svg className={styles.navIcon} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M2 10a8 8 0 1116 0A8 8 0 012 10zm8-4a1 1 0 100 2 1 1 0 000-2zm-1 4a1 1 0 112 0v3a1 1 0 11-2 0v-3z" />
    </svg>
  ),
  Sales: (
    <svg className={styles.navIcon} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
    </svg>
  ),
  Transactions: (
    <svg className={styles.navIcon} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" />
    </svg>
  ),
};

export default function Sidebar({ activeView, onSelect }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  const handleSelect = useCallback(
    (view) => {
      onSelect(view);
      setMenuOpen(false);
    },
    [onSelect]
  );

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      toggleRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, handleKeyDown]);

  return (
    <>
      {/* Desktop / tablet sidebar */}
      <nav aria-label="Primary navigation" className={styles.sidebar}>
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <img src="/quick_hospital_logo.svg" alt="" />
          </div>
          <span className={styles.brandName}>Quick Hospital</span>
        </div>

        <div className={styles.nav}>
          {views.map((view) => (
            <button
              key={view}
              type="button"
              aria-current={activeView === view ? 'page' : undefined}
              onClick={() => handleSelect(view)}
              className={`${styles.navBtn}${activeView === view ? ' ' + styles.active : ''}`}
            >
              {viewIcons[view]}
              {view}
            </button>
          ))}
        </div>

        <div className={styles.sidebarFooter}>Quick Hospital India</div>
      </nav>

      {/* Mobile top bar */}
      <div className={styles.mobileTopBar}>
        <div className={styles.mobileBrand}>
          <img src="/quick_hospital_logo.svg" alt="" width={24} height={24} />
          Quick Hospital
        </div>
        <button
          ref={toggleRef}
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav
          id="mobile-menu"
          aria-label="Primary navigation"
          className={`${styles.mobileMenu}${menuOpen ? '' : ' ' + styles.hidden}`}
        >
          {views.map((view) => (
            <button
              key={view}
              type="button"
              aria-current={activeView === view ? 'page' : undefined}
              onClick={() => handleSelect(view)}
              className={`${styles.navBtn}${activeView === view ? ' ' + styles.active : ''}`}
            >
              {viewIcons[view]}
              {view}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}

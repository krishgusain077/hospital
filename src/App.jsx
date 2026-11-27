import { useState } from 'react';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import DashboardView from './components/views/DashboardView.jsx';
import SalesView from './components/views/SalesView.jsx';
import TransactionsView from './components/views/TransactionsView.jsx';
import styles from './styles/App.module.css';

function getView(activeView) {
  switch (activeView) {
    case 'Dashboard':
      return <DashboardView />;
    case 'Sales':
      return <SalesView />;
    case 'Transactions':
      return <TransactionsView />;
    default:
      return <DashboardView />;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState('Dashboard');

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className={styles.appShell}>
        <Sidebar activeView={activeView} onSelect={setActiveView} />
        <div className={styles.workArea}>
          <Header activeView={activeView} />
          <main id="main-content" className={styles.mainContent}>
            {getView(activeView)}
          </main>
        </div>
      </div>
    </>
  );
}

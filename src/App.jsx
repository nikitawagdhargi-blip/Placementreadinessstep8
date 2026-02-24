import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Dashboard from './components/Dashboard';
import Preferences from './components/Preferences';
import Jobs from './components/Jobs';
import Saved from './components/Saved';
import Status from './components/Status';
import Digest from './components/Digest';
import TestChecklist from './components/TestChecklist';
import Ship from './components/Ship';

function Navigation() {
  const navItems = [
    { path: '/jt/01-dashboard', label: 'Dashboard' },
    { path: '/jt/02-preferences', label: 'Preferences' },
    { path: '/jt/03-jobs', label: 'Jobs' },
    { path: '/jt/04-saved', label: 'Saved' },
    { path: '/jt/05-status', label: 'Status' },
    { path: '/jt/06-digest', label: 'Digest' },
    { path: '/jt/07-test', label: 'Test Checklist' },
    { path: '/jt/08-ship', label: 'Ship' },
  ];

  return (
    <nav className="nav-tabs">
      {navItems.map(item => (
        <NavLink 
          key={item.path}
          to={item.path} 
          className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Job Notification Tracker</h1>
      <Navigation />
    </header>
  );
}

function AppContent() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/jt/01-dashboard" element={<Dashboard />} />
          <Route path="/jt/02-preferences" element={<Preferences />} />
          <Route path="/jt/03-jobs" element={<Jobs />} />
          <Route path="/jt/04-saved" element={<Saved />} />
          <Route path="/jt/05-status" element={<Status />} />
          <Route path="/jt/06-digest" element={<Digest />} />
          <Route path="/jt/07-test" element={<TestChecklist />} />
          <Route path="/jt/08-ship" element={<Ship />} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}

export default App;

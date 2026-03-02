import { useState } from 'react';
import Layout, { type PageId } from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Animals from './pages/Animals';
import Health from './pages/Health';
import Feed from './pages/Feed';
import Reproduction from './pages/Reproduction';
import Sales from './pages/Sales';
import Expenses from './pages/Expenses';
import Employees from './pages/Employees';
import Reports from './pages/Reports';
import Administration from './pages/Administration';

function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':      return <Dashboard />;
      case 'animaux':        return <Animals />;
      case 'sante':          return <Health />;
      case 'alimentation':   return <Feed />;
      case 'reproduction':   return <Reproduction />;
      case 'ventes':         return <Sales />;
      case 'depenses':       return <Expenses />;
      case 'employes':       return <Employees />;
      case 'rapports':       return <Reports />;
      case 'administration': return <Administration />;
      default:               return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default App;

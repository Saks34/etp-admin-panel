import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CreateInstitute from './pages/CreateInstitute';
import GlobalSearch from './pages/GlobalSearch';
import VerticalManager from './pages/VerticalManager';

const App = () => {
  return (
    <Router>
      <div className="flex min-h-screen bg-void-950">
        <Sidebar />
        <div className="ml-72 flex-1 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create-institute" element={<CreateInstitute />} />
            <Route path="/users" element={<GlobalSearch />} />
            <Route path="/verticals" element={<VerticalManager />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;

import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { DashboardProvider } from './context/DashboardContext';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Classes from './pages/Classes';
import Assignments from './pages/Assignments';
import Quizzes from './pages/Quizzes';
import Materials from './pages/Materials';
import Logout from './pages/Logout';

function App() {
  return (
    <DashboardProvider>
      <Router>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="classes" element={<Classes />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="quizzes" element={<Quizzes />} />
            <Route path="materials" element={<Materials />} />
          </Route>
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </Router>
    </DashboardProvider>
  );
}

export default App;

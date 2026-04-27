import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Auth screens
import Welcome from './screens/Welcome';
import Login from './screens/Login';
import Signup from './screens/Signup';
import ForgotPassword from './screens/ForgotPassword';
import ResetPassword from './screens/ResetPassword';

// Core app screens
import Home from './screens/Home';
import Phonics from './screens/Phonics';
import ReadingMode from './screens/ReadingMode';
import Progress from './screens/Progress';
import ProfileSettings from './screens/ProfileSettings';
import ParentDashboard from './screens/ParentDashboard';

const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app-container">
          <Routes>
            {/* Landing */}
            <Route path="/" element={<Navigate to="/welcome" replace />} />
            <Route path="/welcome" element={<Welcome />} />

            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Main app */}
            <Route path="/home" element={<Home />} />
            <Route path="/phonics" element={<Phonics />} />
            <Route path="/read" element={<ReadingMode />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/settings" element={<ProfileSettings />} />
            <Route path="/parent-dashboard" element={<ParentDashboard />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/welcome" replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;

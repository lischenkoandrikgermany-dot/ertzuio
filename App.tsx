import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import New2025 from './pages/New2025';
import Playlists from './pages/Playlists';
import Contacts from './pages/Contacts';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="new" element={<New2025 />} />
          {/* Redirect generic playlists route to car default */}
          <Route path="playlists" element={<Navigate to="/playlists/car" replace />} />
          <Route path="playlists/:type" element={<Playlists />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
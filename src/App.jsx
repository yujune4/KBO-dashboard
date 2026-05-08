import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Broadcast from './pages/Broadcast';
import Archive from './pages/Archive';
import Velocity from './pages/Velocity';
import ClubDetail from './pages/ClubDetail';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Broadcast />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/velocity" element={<Velocity />} />
          <Route path="/club/:clubId" element={<ClubDetail />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
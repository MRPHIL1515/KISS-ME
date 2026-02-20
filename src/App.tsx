/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Landing from './pages/Landing';
import Welcome from './pages/Welcome';
import Games from './pages/Games';
import Letter from './pages/Letter';
import FloatingHearts from './components/FloatingHearts';
import { useState, useEffect } from 'react';

export default function App() {
  const [hasAgreed, setHasAgreed] = useState(false);
  const [name, setName] = useState('');

  useEffect(() => {
    const storedName = localStorage.getItem('valentine_name');
    const agreed = localStorage.getItem('valentine_agreed');
    if (storedName && agreed === 'true') {
      setName(storedName);
      setHasAgreed(true);
    }
  }, []);

  const handleAgree = (userName: string) => {
    setName(userName);
    setHasAgreed(true);
    localStorage.setItem('valentine_name', userName);
    localStorage.setItem('valentine_agreed', 'true');
  };

  return (
    <BrowserRouter>
      <FloatingHearts />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Landing onAgree={handleAgree} />} />
          <Route 
            path="/welcome" 
            element={hasAgreed ? <Welcome name={name} /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/games" 
            element={hasAgreed ? <Games /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/letter" 
            element={hasAgreed ? <Letter name={name} /> : <Navigate to="/" replace />} 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
        
import Login from './pages/Login';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
      
        <Route path="/" element={<Login />} />
        
       
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
        
        
        <Route path="*" element={<h1>404 - Página Não Encontrada</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
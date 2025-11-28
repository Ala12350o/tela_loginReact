import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
        
import Login from './pages/Login';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rota inicial para o login */}
        <Route path="/" element={<Login />} />
        
        {/* Rotas protegidas */}
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
        
        {/* Rota 404 de fallback */}
        <Route path="*" element={<h1>404 - Página Não Encontrada</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
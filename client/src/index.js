import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CatalogPage from './screens/CatalogPage';
import ProductPage from './screens/ProductPage';
import './styles.css';

const root = createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
<Router>
    <Routes>
      <Route path="/" element={<CatalogPage />} />
      <Route path="/product/:id" element={<ProductPage />} />

      </Routes></Router>
  // </React.StrictMode>
);
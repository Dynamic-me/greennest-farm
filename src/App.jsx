import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Products from './pages/Products.jsx';
import Sacrifice from './pages/Sacrifice.jsx';
import EggOrder from './pages/EggOrder.jsx';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/sacrifice" element={<Sacrifice />} />
        <Route path="/order-eggs" element={<EggOrder />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  );
}

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Clients from './pages/Clients';
import IndustriesPage from './pages/IndustriesPage';
import EnquiryPage from './pages/EnquiryPage';

import ContactPage from './pages/ContactPage';
import DetailPage from './pages/DetailPage';
import CatalogueModal from './components/CatalogueModal';

import Profile from './pages/Profile';

function App() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <Router>
      <div className="App">
        <Header onOpenModal={() => setIsModalOpen(true)} />
        <Routes>
          <Route path="/" element={<Home onOpenModal={() => setIsModalOpen(true)} />} />
          <Route path="/home/detailpage" element={<DetailPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/products" element={<Products />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer onOpenModal={() => setIsModalOpen(true)} />
        <CatalogueModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </Router>
  );
}

export default App;

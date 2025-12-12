import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header = ({ onOpenModal }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="header">
            <div className="container header-container">
                <div className="logo">
                    <h1>Vaidik Wires <span className="highlight">Private Limited</span></h1>
                </div>

                <div className={`mobile-backdrop ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>

                <nav className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
                    <ul>
                        <li><NavLink to="/" end className={({ isActive }) => isActive ? "active-link" : ""} onClick={() => setMobileMenuOpen(false)}>Home</NavLink></li>
                        <li><NavLink to="/profile" className={({ isActive }) => isActive ? "active-link" : ""} onClick={() => setMobileMenuOpen(false)}>Profile</NavLink></li>
                        <li><NavLink to="/products" className={({ isActive }) => isActive ? "active-link" : ""} onClick={() => setMobileMenuOpen(false)}>Products</NavLink></li>
                        <li><a href="#" onClick={(e) => { e.preventDefault(); onOpenModal(); setMobileMenuOpen(false); }}>E-Catalogue</a></li>
                        <li><NavLink to="/clients" className={({ isActive }) => isActive ? "active-link" : ""} onClick={() => setMobileMenuOpen(false)}>Clients</NavLink></li>
                        <li><NavLink to="/industries" className={({ isActive }) => isActive ? "active-link" : ""} onClick={() => setMobileMenuOpen(false)}>Industries We Serve</NavLink></li>
                        <li><NavLink to="/enquiry" className={({ isActive }) => isActive ? "active-link" : ""} onClick={() => setMobileMenuOpen(false)}>Enquiry</NavLink></li>
                        <li><NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""} onClick={() => setMobileMenuOpen(false)}>Contact Us</NavLink></li>
                        <li className="nav-btn-item"><a href="tel:+919876543210" className="call-btn-nav">CALL NOW</a></li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu">
                        <span className="bar" style={mobileMenuOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}}></span>
                        <span className="bar" style={mobileMenuOpen ? { opacity: 0 } : {}}></span>
                        <span className="bar" style={mobileMenuOpen ? { transform: 'rotate(-45deg) translate(5px, -6px)' } : {}}></span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;

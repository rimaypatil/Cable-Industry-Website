import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Clients.css';
import heroImg from '../assets/clients_hero.png';

// Mock Data for Clients
const clientsData = [
    { name: 'Reliance Industries', category: 'Energy', logo: 'R' },
    { name: 'Larsen & Toubro', category: 'Construction', logo: 'L&T' },
    { name: 'Infosys', category: 'IT/Telecom', logo: 'Infy' },
    { name: 'Tata Power', category: 'Energy', logo: 'Tata' },
    { name: 'Siemens', category: 'Engineering', logo: 'Sie' },
    { name: 'Indian Oil', category: 'Energy', logo: 'IOCL' },
    { name: 'Adani Power', category: 'Energy', logo: 'Adani' },
    { name: 'Hiranandani', category: 'Construction', logo: 'Hira' },
    { name: 'Cipla', category: 'Manufacturing', logo: 'Cipla' },
    { name: 'Honeywell', category: 'Engineering', logo: 'Well' },
    { name: 'Jindal Steel', category: 'Manufacturing', logo: 'Jindal' },
    { name: 'Shapoorji Pallonji', category: 'Construction', logo: 'SP' }
];

const categories = ['All', 'Energy', 'Construction', 'Raillways', 'Engineering', 'Manufacturing', 'IT/Telecom'];

const Clients = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    // Derived state - no need for useEffect
    const filteredClients = activeCategory === 'All'
        ? clientsData
        : clientsData.filter(client => client.category === activeCategory);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="clients-page">
            {/* Hero Section */}
            <div className="clients-hero" style={{ backgroundImage: `url(${heroImg})` }}>
                <div className="clients-hero-overlay"></div>
                <div className="container clients-hero-content">
                    <div className="breadcrumbs">
                        <NavLink to="/">Home</NavLink> &gt; <span>Clients</span>
                    </div>
                    <h1>Trusted by Industry Leaders</h1>
                    <p>Our commitment to quality has earned the trust of top-performing companies across India and beyond.</p>
                </div>
            </div>

            {/* Clients Grid Section */}
            <section className="clients-section section-padding">
                <div className="container">
                    <div className="section-header text-center">
                        <h4 className="section-eyebrow">Our Prestigious Clients</h4>
                        <h2>Partnering for Success</h2>
                        <div className="divider-center"></div>
                        <p>Delivering excellence to major organizations across power, infrastructure, telecom, and manufacturing sectors.</p>
                    </div>

                    {/* Filter Tabs */}
                    <div className="client-filters">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="clients-grid">
                        {filteredClients.map((client, index) => (
                            <div className="client-card" key={index}>
                                <div className="client-logo-box">
                                    {/* Placeholder for actual logos - using text for now as requested/mocked */}
                                    <span className="logo-text">{client.logo}</span>
                                </div>
                                <h3>{client.name}</h3>
                                <span className="client-cat-tag">{client.category}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials-section section-padding bg-light">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>What Our Clients Say</h2>
                    </div>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <p className="quote">"Global Cable Industries has been our go-to supplier for high-voltage cables. Their quality is unmatched and delivery is always on time."</p>
                            <div className="author">
                                <h5>Proj. Director</h5>
                                <span>Larsen & Toubro</span>
                            </div>
                        </div>
                        <div className="testimonial-card">
                            <p className="quote">"We appreciate their technical expertise and ability to provide customized cabling solutions for our specific plant requirements."</p>
                            <div className="author">
                                <h5>Site Engineer</h5>
                                <span>Reliance Industries</span>
                            </div>
                        </div>
                        <div className="testimonial-card">
                            <p className="quote">"Rugged, durable, and certified products. We have used their armoured cables for underground projects with zero issues."</p>
                            <div className="author">
                                <h5>Sub-Contractor</h5>
                                <span>Metro Rail Project</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-banner section-padding bg-dark text-white text-center">
                <div className="container">
                    <h2>Want to Partner With Us?</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 30px', opacity: 0.9 }}>
                        Reach out for bulk orders, customized cable solutions, or corporate partnerships.
                    </p>
                    <NavLink to="/#enquiry" className="btn btn-primary btn-large">Contact Us</NavLink>
                </div>
            </section>
        </div>
    );
};

export default Clients;

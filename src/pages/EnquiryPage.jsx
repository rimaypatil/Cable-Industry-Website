import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import './EnquiryPage.css';
import heroImg from '../assets/enq_hero.png';

const EnquiryPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setFormStatus('success');
            // Reset after a few seconds
            setTimeout(() => setFormStatus('idle'), 5000);
        }, 1500);
    };

    return (
        <div className="enquiry-page">
            {/* Minimal Hero */}
            <div className="enq-hero" style={{ backgroundImage: `url(${heroImg})` }}>
                <div className="enq-hero-overlay"></div>
                <div className="container enq-hero-content">
                    <div className="breadcrumbs">
                        <NavLink to="/">Home</NavLink> &gt; <span>Enquiry</span>
                    </div>
                    <h1>Enquiry Form</h1>
                    <p>We’re here to help you with product details, pricing, bulk orders, and custom cable requirements.</p>
                </div>
            </div>

            {/* Main Form Section */}
            <section className="enquiry-form-section section-padding">
                <div className="container">
                    <div className="form-card">

                        {formStatus === 'success' ? (
                            <div className="success-message">
                                <div className="success-icon">✅</div>
                                <h3>Thank you for reaching out!</h3>
                                <p>Your enquiry has been securely received. Our team will contact you shortly.</p>
                                <button className="btn btn-primary" onClick={() => setFormStatus('idle')}>Send Another Enquiry</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Full Name *</label>
                                        <input type="text" placeholder="John Doe" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Company Name</label>
                                        <input type="text" placeholder="Global Corp (Optional)" />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Email Address *</label>
                                        <input type="email" placeholder="john@company.com" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Phone Number *</label>
                                        <input type="tel" placeholder="+91 98765 43210" required />
                                    </div>
                                </div>

                                <div className="form-group full-width">
                                    <label>Product Requirement *</label>
                                    <select required defaultValue="">
                                        <option value="" disabled>Select a Product Type</option>
                                        <option value="Copper Cables">Copper Cables</option>
                                        <option value="Aluminium Cables">Aluminium Cables</option>
                                        <option value="Flexible Wires">Flexible Wires</option>
                                        <option value="Armoured Cables">Armoured Cables</option>
                                        <option value="Control Cables">Control Cables</option>
                                        <option value="High Voltage Cables">High Voltage Cables</option>
                                        <option value="Custom Requirement">Custom Cable Requirements</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="form-group full-width">
                                    <label>Message / Details</label>
                                    <textarea rows="5" placeholder="Please specify quantity, technical specs, or any other details..." required></textarea>
                                </div>

                                <div className="form-submit text-center">
                                    <button type="submit" className="btn btn-primary btn-large" disabled={formStatus === 'submitting'}>
                                        {formStatus === 'submitting' ? 'Sending...' : 'Submit Enquiry'}
                                    </button>
                                    <p className="security-note">🔒 Your information is securely processed.</p>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* Contact Strip */}
            <section className="contact-strip bg-light">
                <div className="container strip-flex">
                    <span className="strip-label">Prefer direct communication?</span>
                    <div className="strip-info">
                        <div className="strip-item">
                            <span className="icon">📞</span>
                            <a href="tel:+919876543210">+91 98765 43210</a>
                        </div>
                        <div className="strip-item">
                            <span className="icon">✉️</span>
                            <a href="mailto:info@globalcableindustries.com">info@globalcableindustries.com</a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EnquiryPage;

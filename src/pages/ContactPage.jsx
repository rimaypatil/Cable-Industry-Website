import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import './ContactPage.css';

const ContactPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [formStatus, setFormStatus] = useState('idle');

    const handleQuickMessage = (e) => {
        e.preventDefault();
        setFormStatus('sending');
        setTimeout(() => {
            setFormStatus('sent');
            setTimeout(() => setFormStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <div className="contact-page">
            {/* Top Banner (CSS Only) */}
            <div className="contact-banner">
                <div className="container">
                    <div className="breadcrumbs-contact">
                        <NavLink to="/">Home</NavLink> &gt; <span>Contact Us</span>
                    </div>
                    <h1>CONTACT US</h1>
                </div>
            </div>

            {/* Company Name Header */}
            <div className="contact-header text-center section-padding-small">
                <div className="container">
                    <h2>Global Cable Industries</h2>
                    <div className="divider-center"></div>
                </div>
            </div>

            {/* Main Content Split */}
            <section className="contact-split section-padding-bottom">
                <div className="container split-layout">

                    {/* Left Column: Address & Info */}
                    <div className="contact-info-col">
                        <div className="info-block">
                            <h3>Corporate Office</h3>
                            <address>
                                Office No. 104 & 105, Neelkanth Tower,<br />
                                Near McDonald’s, Kanakia Cross Road,<br />
                                Mira Road (E), Thane,<br />
                                Mumbai, Maharashtra – 401107
                            </address>
                        </div>

                        <div className="info-block">
                            <h3>Manufacturing Unit</h3>
                            <address>
                                Plot No. 48/49 and 54 to 59,<br />
                                Jambhale Pada, Opp. Goshala,<br />
                                Palghar (West), Maharashtra – 401404
                            </address>
                        </div>

                        <div className="info-block contact-details">
                            <div className="detail-row">
                                <span className="icon">📞</span>
                                <div>
                                    <strong>Phone:</strong><br />
                                    <a href="tel:+919876543210">+91 98765 43210</a>
                                </div>
                            </div>
                            <div className="detail-row">
                                <span className="icon">✉️</span>
                                <div>
                                    <strong>Email:</strong><br />
                                    <a href="mailto:info@globalcableindustries.com">info@globalcableindustries.com</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Map */}
                    <div className="contact-map-col">
                        <div className="map-card">
                            {/* Embedded Google Map Placeholder - pointing to Mira Road */}
                            <iframe
                                title="Global Cable Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.160166292723!2d72.8535!3d19.2755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDE2JzMxLjgiTiA3MsKwNTEnMTIuNiJF!5e0!3m2!1sen!2sin!4v1634567890123!5m2!1sen!2sin"
                                width="100%"
                                height="400"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy">
                            </iframe>
                            <div className="map-highlight">
                                <span>📍 Head Office</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Optional Quick Form */}
            <section className="quick-form-section bg-light section-padding">
                <div className="container">
                    <div className="quick-form-container">
                        <h3>Send a Quick Message</h3>
                        <form onSubmit={handleQuickMessage} className="compact-form">
                            <div className="cf-row">
                                <input type="text" placeholder="Your Name" required />
                                <input type="email" placeholder="Your Email" required />
                            </div>
                            <textarea placeholder="Your Message" rows="3" required></textarea>
                            <button type="submit" className="btn btn-primary" disabled={formStatus !== 'idle'}>
                                {formStatus === 'idle' ? 'Send Message' : formStatus === 'sending' ? 'Sending...' : 'Sent!'}
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;

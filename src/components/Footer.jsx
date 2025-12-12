import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedinIn, FaFacebookF, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = ({ onOpenModal }) => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                {/* Company Info */}
                <div className="footer-col">
                    <h3>Global Cable Industries</h3>
                    <p>
                        Leading manufacturer of high-quality electrical and industrial cables.
                        Committed to safety, performance, and reliability across all sectors.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-col">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/profile">Profile</Link></li>
                        <li><Link to="/products">Products</Link></li>
                        <li><Link to="/clients">Clients</Link></li>
                    </ul>
                </div>

                {/* Support / Legal */}
                <div className="footer-col">
                    <h4>Support & Info</h4>
                    <ul>
                        <li>
                            <button onClick={(e) => { e.preventDefault(); if (onOpenModal) onOpenModal(); }}>
                                E-Catalogue
                            </button>
                        </li>
                        <li><Link to="/contact">Contact Us</Link></li>
                        <li><Link to="/enquiry">Enquiry Form</Link></li>
                        <li><Link to="#">Privacy Policy</Link></li>
                    </ul>
                </div>

                {/* Contact Us */}
                <div className="footer-col">
                    <h4>Contact Us</h4>
                    <p>Registered Office Address</p>
                    <p>Phone: +91 98765 43210</p>
                    <p>Email: info@globalcableindustries.com</p>
                </div>

                {/* Social Media */}
                <div className="footer-col">
                    <h4>Social Media</h4>
                    <div className="social-icons">
                        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
                        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
                        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Global Cable Industries. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;

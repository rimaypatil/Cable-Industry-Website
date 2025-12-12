import React from 'react';
import './Enquiry.css';

const Enquiry = () => {
    return (
        <section id="enquiry" className="enquiry-section">
            <div className="container enquiry-container">
                <div className="enquiry-form-wrapper">
                    <div className="section-title text-left">
                        <h2>Request A Quote</h2>
                        <p>Get a custom quote for your cable requirements today.</p>
                    </div>

                    <form className="enquiry-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" placeholder="Your Name" />
                            </div>
                            <div className="form-group">
                                <label>Company</label>
                                <input type="text" placeholder="Company Name" />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" placeholder="email@example.com" />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input type="tel" placeholder="+91 XXXXX XXXXX" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Product Requirement</label>
                            <select>
                                <option>Select Product Type</option>
                                <option>Copper Cables</option>
                                <option>Aluminium Cables</option>
                                <option>Armoured Cables</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Message</label>
                            <textarea rows="4" placeholder="Describe your requirement..."></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary full-width">Submit Enquiry</button>
                    </form>
                </div>

                <div className="enquiry-illustration">
                    {/* Illustration using CSS/SVG or just a background block for now */}
                    <div className="illustration-box">
                        <h3>Ready to get started?</h3>
                        <p>Our team is available 24/7 to answer your queries.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Enquiry;

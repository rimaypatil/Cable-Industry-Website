import React, { useState } from 'react';
import './CatalogueModal.css';
import catIcon from '../assets/catalogue_icon.png';

const CatalogueModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    });
    const [isDownloading, setIsDownloading] = useState(false);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsDownloading(true);

        // Simulate API call/processing
        setTimeout(() => {
            // Trigger fake download
            const link = document.createElement('a');
            link.href = '#'; // In a real app, this would be the PDF URL
            link.setAttribute('download', 'Global_Cable_Catalogue.pdf');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setIsDownloading(false);
            onClose(); // Close modal after download starts
            alert("Download started!"); // Optional feedback
        }, 1500);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>&times;</button>

                <div className="modal-header">
                    <img src={catIcon} alt="Catalogue Icon" className="modal-icon" />
                    <h2>Download Our E-Catalogue</h2>
                    <p>Please fill in your details to receive the complete product catalogue.</p>
                </div>

                <form className="modal-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="john@company.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Contact Number</label>
                        <input
                            type="tel"
                            name="phone"
                            required
                            placeholder="+91 98765 43210"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-block" disabled={isDownloading}>
                        {isDownloading ? 'Processing...' : 'Download Catalogue'}
                    </button>

                    <p className="privacy-text">We respect your privacy. Your information will not be shared.</p>
                </form>
            </div>
        </div>
    );
};

export default CatalogueModal;

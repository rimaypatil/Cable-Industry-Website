import React from 'react';
import './Clients.css';

const Clients = () => {
    return (
        <section id="clients" className="clients-section">
            <div className="container">
                <div className="section-title">
                    <h2>Trusted By Leading Companies</h2>
                </div>
                <div className="clients-grid">
                    {/* Placeholders for logos */}
                    <div className="client-logo">LOGO 1</div>
                    <div className="client-logo">LOGO 2</div>
                    <div className="client-logo">LOGO 3</div>
                    <div className="client-logo">LOGO 4</div>
                    <div className="client-logo">LOGO 5</div>
                </div>
            </div>
        </section>
    );
};

export default Clients;

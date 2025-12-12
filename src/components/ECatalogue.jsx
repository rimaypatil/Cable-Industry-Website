import React from 'react';
import './ECatalogue.css';

const ECatalogue = () => {
    return (
        <section id="catalogue" className="catalogue-section">
            <div className="container catalogue-container">
                <div className="catalogue-content">
                    <h2>Download Our E-Catalogue</h2>
                    <p>Explore our complete range of cables, specifications, and technical data sheets.</p>
                </div>
                <div className="catalogue-action">
                    <a href="/catalogue.pdf" className="btn btn-primary btn-large" download>Download PDF &darr;</a>
                </div>
            </div>
        </section>
    );
};

export default ECatalogue;

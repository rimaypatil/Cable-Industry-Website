import React from 'react';
import './Hero.css';
import heroImage from '../assets/hero.png';

const Hero = ({ onOpenModal }) => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <span className="hero-label">We Power The World</span>
                    <h1>Quality Cables Engineered for <span className="highlight-text">Performance & Reliability</span></h1>
                    <p>Global Cable Industries delivers high-grade electrical and industrial cables trusted across infrastructure, power, telecom, and engineering sectors.</p>
                    <div className="hero-buttons">
                        <a href="#products" className="btn btn-primary">Explore Products</a>
                        <button
                            id="openCatalogueBtn"
                            className="btn btn-outline"
                            onClick={(e) => { e.preventDefault(); onOpenModal(); }}
                        >
                            Download E-Catalogue
                        </button>
                    </div>
                </div>
                <div className="hero-image">
                    <img src={heroImage} alt="Industrial Cables" />
                    <div className="hero-badge">
                        <span className="number">20+</span>
                        <span className="text">Years of Excellence</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

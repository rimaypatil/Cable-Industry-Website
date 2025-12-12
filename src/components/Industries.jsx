import React from 'react';
import './Industries.css';

const industries = [
    { icon: '⚡', name: 'Power & Energy' },
    { icon: '🏗️', name: 'Construction' },
    { icon: '📡', name: 'Telecom' },
    { icon: '🌉', name: 'Infrastructure' },
    { icon: '🏭', name: 'Manufacturing' },
    { icon: '🚗', name: 'Automotive' },
    { icon: '♻️', name: 'Renewable Energy' },
    { icon: '🚢', name: 'Marine & Offshore' },
];

const Industries = () => {
    return (
        <section id="industries" className="industries-section">
            <div className="container">
                <div className="section-title light">
                    <h2>Industries We Serve</h2>
                    <p>Trusted solutions for critical sectors</p>
                </div>

                <div className="industries-grid">
                    {industries.map((item, index) => (
                        <div className="industry-card" key={index}>
                            <div className="icon">{item.icon}</div>
                            <h3>{item.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Industries;

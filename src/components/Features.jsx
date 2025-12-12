import React from 'react';
import './Features.css';

const features = [
    { icon: '🛡️', title: 'Quality Assurance', desc: 'Strict adherence to international manufacturing standards.' },
    { icon: '📦', title: 'Wide Product Range', desc: 'All cable types under one roof for your convenience.' },
    { icon: '🚚', title: 'Reliable Delivery', desc: 'On-time supply across India and global markets.' },
    { icon: '🔧', title: 'Technical Expertise', desc: 'Custom cable solutions tailored to your specific needs.' },
];

const Features = () => {
    return (
        <section className="features-section">
            <div className="container">
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div className="feature-card" key={index}>
                            <div className="feature-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

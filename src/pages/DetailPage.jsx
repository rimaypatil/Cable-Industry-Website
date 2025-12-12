import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DetailPage.css';
import plantImage from '../assets/profile_manufacture.png';

const DetailPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="detail-page">
            {/* Hero Section */}
            <div className="detail-hero">
                <div className="container">
                    <Link to="/" className="back-link">← Back to Home</Link>
                    <h1>About Our Manufacturing Excellence</h1>
                </div>
            </div>

            <div className="container detail-content-layout section-padding">
                <div className="detail-main">
                    {/* Intro Section */}
                    <section className="detail-section intro">
                        <h2>Building the Lifelines of Industry</h2>
                        <p className="lead-text">
                            Global Cable Industries is a trusted manufacturer of electrical, industrial, and customized cables built to international safety and performance standards.
                        </p>
                        <p>
                            Since our inception in 2005, we have been at the forefront of the cable manufacturing industry, driven by a passion for engineering excellence and a commitment to quality. Our journey began with a simple mission: to provide reliable cabling solutions that empower infrastructure and industry. Today, we are proud partners to some of the largest names in power, construction, and telecommunications.
                        </p>
                        <p>
                            We go beyond just manufacturing; we engineer solutions that withstand the toughest environments. From high-voltage transmission lines to delicate communication fibers, every meter of cable that leaves our facility is a testament to our dedication to precision and safety.
                        </p>
                    </section>

                    {/* Vision & Mission */}
                    <section className="detail-section vision-mission">
                        <h3>Our Vision & Mission</h3>
                        <div className="vm-grid">
                            <div className="vm-card">
                                <h4>Vision</h4>
                                <p>To be the global benchmark for quality and innovation in cable manufacturing, connecting the world with sustainable and reliable power solutions.</p>
                            </div>
                            <div className="vm-card">
                                <h4>Mission</h4>
                                <p>To deliver superior products through continuous technological advancement, strict quality adherence, and customer-centric service, ensuring safety and efficiency in every connection.</p>
                            </div>
                        </div>
                    </section>

                    {/* Production Capabilities */}
                    <section className="detail-section capabilities">
                        <h3>Our Production Capabilities</h3>
                        <p>
                            Our state-of-the-art manufacturing unit in Palghar is equipped with advanced German machinery and automated production lines, allowing us to maintain high capacity without compromising on precision.
                        </p>
                        <ul className="capability-list">
                            <li><strong>Diverse Product Range:</strong> From PVC/XLPE Power Cables to Control and Instrumentation cables.</li>
                            <li><strong>Advanced Testing Facility:</strong> In-house laboratory for tensile, conductivity, and high-voltage testing.</li>
                            <li><strong>Safety Compliance:</strong> All products meet IS, IEC, and BS specifications.</li>
                            <li><strong>Custom Engineering:</strong> Ability to design cables for specific temperature, chemical, and mechanical requirements.</li>
                        </ul>
                    </section>
                </div>

                {/* Sidebar Image & Why Choose Us */}
                <aside className="detail-sidebar">
                    <div className="sidebar-image-card">
                        <img src={plantImage} alt="Manufacturing Plant" />
                        <div className="img-caption">State-of-the-art Facility</div>
                    </div>

                    <div className="why-us-widget">
                        <h3>Why Choose Us?</h3>
                        <ul className="check-list">
                            <li>Experience since 2005</li>
                            <li>Modern Automated Machinery</li>
                            <li>Strict Quality Checks (ISO Certified)</li>
                            <li>Fast & Reliable Delivery</li>
                            <li>Trusted by Major Industry Leaders</li>
                        </ul>
                        <div className="cta-widget">
                            <p>Need a custom quote?</p>
                            <Link to="/enquiry" className="btn btn-primary full-width-btn">Enquire Now</Link>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default DetailPage;

import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './IndustriesPage.css';
import heroImg from '../assets/ind_hero.png';
import powerImg from '../assets/ind_power.png';
import constructionImg from '../assets/ind_construction.png';
import telecomImg from '../assets/ind_telecom.png';
import autoImg from '../assets/ind_auto.png';

// Grid Data
const industriesList = [
    { title: "Power & Energy", icon: "⚡", desc: "High-performance cables for power transmission and distribution." },
    { title: "Construction", icon: "🏗️", desc: "Reliable wiring solutions for commercial and residential projects." },
    { title: "Telecom", icon: "📡", desc: "Cables built for data transfer and communication networks." },
    { title: "Manufacturing", icon: "⚙️", desc: "Durable industrial cables for heavy-duty applications." },
    { title: "Automotive", icon: "🚗", desc: "Custom-designed cables for vehicles and control systems." },
    { title: "Renewable Energy", icon: "☀️", desc: "Weather-resistant cables for solar and wind power projects." },
    { title: "Oil & Gas", icon: "🛢️", desc: "Flame-retardant and high-strength cables for rig safety." },
    { title: "Public Sector", icon: "🏛️", desc: "Infrastructure cables used in large-scale government projects." },
];

const IndustriesPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="industries-page">
            {/* Hero Section */}
            <div className="ind-hero" style={{ backgroundImage: `url(${heroImg})` }}>
                <div className="ind-hero-overlay"></div>
                <div className="container ind-hero-content">
                    <div className="breadcrumbs">
                        <NavLink to="/">Home</NavLink> &gt; <span>Industries</span>
                    </div>
                    <h1>Industries We Serve</h1>
                    <p>Delivering reliable and high-performance cable solutions across diverse sectors.</p>
                </div>
            </div>

            {/* Intro Section */}
            <section className="ind-intro section-padding text-center">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h4 className="section-eyebrow">Supporting Growth Across Multiple Sectors</h4>
                    <h2>Engineered for Every Environment</h2>
                    <div className="divider-center"></div>
                    <p>
                        Global Cable Industries provides advanced electrical and industrial cable solutions designed to meet the specific needs of various industries. With strict quality standards, durable materials, and precision engineering, we ensure safe and efficient cable performance in every application.
                    </p>
                </div>
            </section>

            {/* Industries Grid */}
            <section className="ind-grid-section section-padding bg-light">
                <div className="container">
                    <div className="ind-grid">
                        {industriesList.map((ind, index) => (
                            <div className="ind-card" key={index}>
                                <div className="ind-icon">{ind.icon}</div>
                                <h3>{ind.title}</h3>
                                <p>{ind.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Detailed Highlights - Alternating */}
            <section className="ind-details section-padding">
                <div className="container">

                    {/* Power Sector */}
                    <div className="detail-row">
                        <div className="detail-img">
                            <img src={powerImg} alt="Power & Energy" />
                        </div>
                        <div className="detail-text">
                            <h3>Power & Energy Sector</h3>
                            <p>We empower the nation's energy grid with high-voltage solutions designed for minimal transmission loss and maximum durability.</p>
                            <ul className="detail-list">
                                <li>High conductivity copper cables</li>
                                <li>XLPE insulated power cables</li>
                                <li>High voltage transmission solutions</li>
                                <li>Long service life in outdoor conditions</li>
                            </ul>
                        </div>
                    </div>

                    {/* Construction Sector */}
                    <div className="detail-row reverse">
                        <div className="detail-img">
                            <img src={constructionImg} alt="Construction" />
                        </div>
                        <div className="detail-text">
                            <h3>Construction & Infrastructure</h3>
                            <p>From skyscrapers to smart cities, our building wires ensure safety and reliability for modern infrastructure projects.</p>
                            <ul className="detail-list">
                                <li>FRLS (Flame Retardant Low Smoke) wires</li>
                                <li>Armoured cables for foundation work</li>
                                <li>Flexible control cables for automation</li>
                                <li>Compliance with safety codes</li>
                            </ul>
                        </div>
                    </div>

                    {/* Telecom Sector */}
                    <div className="detail-row">
                        <div className="detail-img">
                            <img src={telecomImg} alt="Telecom" />
                        </div>
                        <div className="detail-text">
                            <h3>Telecom & Communications</h3>
                            <p>Connecting the world with precision-engineered cables for data transfer, signal clarity, and network stability.</p>
                            <ul className="detail-list">
                                <li>High-speed data cables</li>
                                <li>Signal control cables</li>
                                <li>Interference shielding</li>
                                <li>Weather-proof outdoor cabling</li>
                            </ul>
                        </div>
                    </div>

                    {/* Automotive Sector */}
                    <div className="detail-row reverse">
                        <div className="detail-img">
                            <img src={autoImg} alt="Automotive" />
                        </div>
                        <div className="detail-text">
                            <h3>Automotive & Manufacturing</h3>
                            <p>Driving innovation with heat-resistant and flexible wiring solutions for vehicles, robotics, and industrial machinery.</p>
                            <ul className="detail-list">
                                <li>Automotive wiring harnesses</li>
                                <li>Heat-resistant insulation</li>
                                <li>Oil and chemical resistant sheath</li>
                                <li>Flexible multi-core cables</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </section>

            {/* CTA Banner */}
            <section className="cta-banner section-padding bg-dark text-white text-center">
                <div className="container">
                    <h2>Looking for Industry-Specific Cable Solutions?</h2>
                    <div className="btn-group-center">
                        <NavLink to="/products" className="btn btn-primary">Explore Products</NavLink>
                        <NavLink to="/#enquiry" className="btn btn-secondary">Contact Us</NavLink>
                    </div>
                </div>
            </section>

            {/* Download Catalogue Box */}
            <section className="cat-box-section section-padding">
                <div className="container">
                    <div className="cat-box">
                        <div>
                            <h3>Technical Specifications & Guides</h3>
                            <p>Download our complete e-catalogue to see detailed specs for each industry application.</p>
                        </div>
                        <button className="btn btn-outline" onClick={() => document.getElementById('catalogue-link').click()}>Download E-Catalogue</button>
                        {/* Hidden link for simulated click if needed, or link to modal trigger in real header */}
                        <a href="#" id="catalogue-link" style={{ display: 'none' }}>Trigger</a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default IndustriesPage;

import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Products.css';
import heroImg from '../assets/prod_hero.png';

// Import category images
import copperImg from '../assets/copper.png';
import alumImg from '../assets/spools.png'; // Reusing for now
import flexImg from '../assets/spools.png';
import undergroundImg from '../assets/cat_underground.png';
import armouredImg from '../assets/armoured.png';
import controlImg from '../assets/cat_control.png';
import autoImg from '../assets/cat_auto.png';
import hvImg from '../assets/cat_hv.png';
import houseImg from '../assets/cat_house.png';
import customImg from '../assets/hero.png'; // Reusing hero

const categories = [
    { title: "Copper Cables", img: copperImg, desc: "High conductivity pure copper cables." },
    { title: "Aluminium Cables", img: alumImg, desc: "Lightweight and durable power cables." },
    { title: "Flexible Wires", img: flexImg, desc: "Multi-strand wires for complex routing." },
    { title: "Underground Cables", img: undergroundImg, desc: "Robust insulation for subterranean use." },
    { title: "Armoured Cables", img: armouredImg, desc: "Steel-wire reinforced for protection." },
    { title: "Control Cables", img: controlImg, desc: "Precision signal transmission cables." },
    { title: "Automotive Cables", img: autoImg, desc: "Vibrant, heat-resistant vehicle wiring." },
    { title: "High-Voltage Cables", img: hvImg, desc: "Designed for intensive power transmission." },
    { title: "House Wiring", img: houseImg, desc: "Safe and reliable domestic wiring." },
    { title: "Custom Solutions", img: customImg, desc: "Tailored cables for specific needs." },
];

const Products = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="products-page">
            {/* Hero Banner */}
            <div className="prod-hero" style={{ backgroundImage: `url(${heroImg})` }}>
                <div className="prod-hero-overlay"></div>
                <div className="container prod-hero-content">
                    <div className="breadcrumbs">
                        <NavLink to="/">Home</NavLink> &gt; <span>Products</span>
                    </div>
                    <h1>Explore Our High-Performance Cable Solutions</h1>
                    <p>Engineered for durability, safety, and exceptional performance across multiple industries.</p>
                </div>
            </div>

            {/* Product Categories Grid */}
            <section className="prod-categories section-padding">
                <div className="container">
                    <div className="prod-grid">
                        {categories.map((cat, index) => (
                            <div className="prod-card" key={index}>
                                <div className="prod-card-img">
                                    <img src={cat.img} alt={cat.title} />
                                    <div className="prod-card-overlay">
                                        <button className="btn btn-primary btn-sm">View Products</button>
                                    </div>
                                </div>
                                <div className="prod-card-info">
                                    <h3>{cat.title}</h3>
                                    <p>{cat.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-prods section-padding bg-light">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Best Sellers</h2>
                        <p>Our most trusted and widely used cable products.</p>
                    </div>
                    <div className="featured-grid">
                        <div className="featured-card">
                            <div className="badge-new">Best Seller</div>
                            <img src={copperImg} alt="3 Core XLPE" />
                            <h4>3 Core XLPE Cable</h4>
                            <ul>
                                <li>High thermal rating</li>
                                <li>Moisture resistant</li>
                                <li>Long service life</li>
                            </ul>
                            <button className="btn btn-outline full-width">View Details</button>
                        </div>
                        <div className="featured-card">
                            <img src={armouredImg} alt="Armoured Power" />
                            <h4>4 Core Armoured Cable</h4>
                            <ul>
                                <li>Steel wire armour</li>
                                <li>Mechanical protection</li>
                                <li>Direct burial ready</li>
                            </ul>
                            <button className="btn btn-outline full-width">View Details</button>
                        </div>
                        <div className="featured-card">
                            <img src={houseImg} alt="FR House Wire" />
                            <h4>FR House Wire (90m)</h4>
                            <ul>
                                <li>Flame retardant</li>
                                <li>Lead-free PVC</li>
                                <li>High insulation resistance</li>
                            </ul>
                            <button className="btn btn-outline full-width">View Details</button>
                        </div>
                        <div className="featured-card">
                            <img src={flexImg} alt="Multicore Flexible" />
                            <h4>Multicore Flexible Cable</h4>
                            <ul>
                                <li>High flexibility</li>
                                <li>Oil resistant sheath</li>
                                <li>Compact design</li>
                            </ul>
                            <button className="btn btn-outline full-width">View Details</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Detailed Showcase */}
            <section className="showcase-section section-padding">
                <div className="container">
                    <div className="showcase-row">
                        <div className="showcase-img">
                            <img src={copperImg} alt="Copper Cables Detail" />
                        </div>
                        <div className="showcase-text">
                            <h3>Copper Cables</h3>
                            <p>Our premium range of copper cables offers superior conductivity and is manufactured using 99.9% pure electrolytic grade copper.</p>
                            <ul className="check-list">
                                <li>High conductivity & Low resistance</li>
                                <li>Excellent heat dissipation</li>
                                <li>Flame retardant insulation options</li>
                                <li>Available in single & multi-core</li>
                            </ul>
                            <button className="btn btn-primary">See All Copper Cables</button>
                        </div>
                    </div>

                    <div className="showcase-row reverse">
                        <div className="showcase-img">
                            <img src={armouredImg} alt="Armoured Cables Detail" />
                        </div>
                        <div className="showcase-text">
                            <h3>Armoured Power Cables</h3>
                            <p>Designed for the toughest environments, our armoured cables provide exceptional mechanical protection against crushing and impact.</p>
                            <ul className="check-list">
                                <li>Galvanized steel wire/strip armour</li>
                                <li>Suitable for underground trenching</li>
                                <li>Rodent and termite resistant</li>
                                <li>Heavy-duty PVC/XLPE insulation</li>
                            </ul>
                            <button className="btn btn-primary">See All Armoured Cables</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tech Specs */}
            <section className="tech-specs section-padding bg-dark text-white">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="text-white">Built with Precision & Certified Quality</h2>
                    </div>
                    <div className="specs-grid">
                        <div className="spec-item">
                            <div className="spec-icon">📜</div>
                            <span>ISO Certified</span>
                        </div>
                        <div className="spec-item">
                            <div className="spec-icon">⚡</div>
                            <span>High Voltage Ready</span>
                        </div>
                        <div className="spec-item">
                            <div className="spec-icon">🔥</div>
                            <span>Fire Resistant</span>
                        </div>
                        <div className="spec-item">
                            <div className="spec-icon">🛡️</div>
                            <span>Multi-Layer Shield</span>
                        </div>
                        <div className="spec-item">
                            <div className="spec-icon">🌐</div>
                            <span>Intl. Standards</span>
                        </div>
                        <div className="spec-item">
                            <div className="spec-icon">🧪</div>
                            <span>Lab Tested</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Catalogue Download */}
            <section className="catalogue-banner">
                <div className="container catalogue-flex">
                    <div className="cat-text">
                        <h2>Need Detailed Specifications?</h2>
                        <p>Download our complete cable catalog with sizing, technical data, and certifications.</p>
                    </div>
                    <button className="btn btn-primary btn-large">Download E-Catalogue</button>
                </div>
            </section>

            {/* Industry Links */}
            <section className="industry-preview section-padding">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Serving Critical Industries</h2>
                    </div>
                    <div className="ind-grid-mini">
                        {['Power & Energy', 'Construction', 'Telecom', 'Infrastructure', 'Automotive', 'Renewable'].map((ind, i) => (
                            <div className="ind-tile" key={i}>{ind}</div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Client Logos */}
            <section className="clients-strip section-padding bg-light">
                <div className="container">
                    <h4 className="text-center section-eyebrow">Trusted by Leading Companies</h4>
                    <div className="logo-strip-flex">
                        <div className="logo-placeholder">CLIENT 1</div>
                        <div className="logo-placeholder">CLIENT 2</div>
                        <div className="logo-placeholder">CLIENT 3</div>
                        <div className="logo-placeholder">CLIENT 4</div>
                        <div className="logo-placeholder">CLIENT 5</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Products;

import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Profile.css';
import factoryImg from '../assets/profile_manufacture.png';
import leader1 from '../assets/leader1.png';
import leader2 from '../assets/leader2.png';
import leader3 from '../assets/leader3.png';
import qualityBadge from '../assets/quality_badge.png';

const Profile = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="profile-page">
            {/* Hero Section */}
            <section className="profile-hero">
                <div className="container">
                    <div className="profile-hero-content">
                        <div className="breadcrumbs">
                            <NavLink to="/">Home</NavLink> &gt; <span>Profile</span>
                        </div>
                        <h1>About Global Cable Industries</h1>
                        <p className="subtitle">Committed to Excellence in Cable Engineering and Manufacturing</p>
                    </div>
                </div>
            </section>

            {/* Company Overview */}
            <section className="company-overview section-padding">
                <div className="container overview-grid">
                    <div className="overview-text">
                        <h4 className="section-eyebrow">Who We Are</h4>
                        <h2>Leading the Way in Cable Solutions</h2>
                        <div className="divider-left"></div>
                        <p className="overview-desc">
                            Global Cable Industries is a leading manufacturer of high-quality electrical and industrial cables serving national and international markets. With years of expertise and a strong commitment to innovation, we deliver reliable cable solutions for power, telecom, construction, automotive, energy, and infrastructure sectors.
                        </p>
                        <ul className="overview-highlights">
                            <li>Decades of manufacturing experience</li>
                            <li>Advanced cable production technology</li>
                            <li>Skilled engineering and R&D team</li>
                            <li>Pan-India and overseas distribution network</li>
                        </ul>
                    </div>
                    <div className="overview-image">
                        <img src={factoryImg} alt="Global Cable Industries Factory" />
                        <div className="image-accent"></div>
                    </div>
                </div>
            </section>

            {/* Mission, Vision, Values */}
            <section className="mvv-section section-padding bg-light">
                <div className="container">
                    <div className="mvv-grid">
                        <div className="mvv-card">
                            <div className="mvv-icon">🎯</div>
                            <h3>Our Mission</h3>
                            <p>To deliver superior and safe cable solutions through continuous innovation, precision manufacturing, and customer-centric service.</p>
                        </div>
                        <div className="mvv-card featured">
                            <div className="mvv-icon">👁️</div>
                            <h3>Our Vision</h3>
                            <p>To become the most trusted global brand in the cable manufacturing industry, setting benchmarks in quality and reliability.</p>
                        </div>
                        <div className="mvv-card">
                            <div className="mvv-icon">💎</div>
                            <h3>Core Values</h3>
                            <ul className="values-list">
                                <li>Integrity</li>
                                <li>Quality</li>
                                <li>Safety</li>
                                <li>Innovation</li>
                                <li>Reliability</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Infrastructure */}
            <section className="infrastructure-section section-padding">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Our Manufacturing Strength</h2>
                        <p>Advanced Facilities Ensuring World-Class Cable Production</p>
                    </div>
                    <div className="infra-grid">
                        <div className="infra-item">
                            <div className="infra-icon-box">⚙️</div>
                            <h4>Automated Production</h4>
                            <p>Fully automated lines ensuring precision</p>
                        </div>
                        <div className="infra-item">
                            <div className="infra-icon-box">🧪</div>
                            <h4>Testing Labs</h4>
                            <p>Modern laboratories for rigorous testing</p>
                        </div>
                        <div className="infra-item">
                            <div className="infra-icon-box">👷</div>
                            <h4>Skilled Workforce</h4>
                            <p>Expert engineers and trained technicians</p>
                        </div>
                        <div className="infra-item">
                            <div className="infra-icon-box">🛡️</div>
                            <h4>Quality Control</h4>
                            <p>Strict checks at every production stage</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quality Assurance */}
            <section className="quality-section section-padding bg-dark text-white">
                <div className="container quality-container">
                    <div className="quality-content">
                        <h4 className="section-eyebrow accent-color">Quality You Can Trust</h4>
                        <h2>Certified Excellence</h2>
                        <p>We adhere to the highest international standards to ensure safety and durability.</p>
                        <ul className="quality-points">
                            <li>✅ ISO & industry-certified processes</li>
                            <li>✅ 100% inspection and testing</li>
                            <li>✅ High-grade copper and raw materials</li>
                            <li>✅ Strict safety guidelines compliance</li>
                        </ul>
                    </div>
                    <div className="quality-badge-wrapper">
                        <img src={qualityBadge} alt="Quality Certified" className="badge-pulse" />
                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section className="leadership-section section-padding">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Leadership & Expertise</h2>
                    </div>
                    <div className="leadership-grid">
                        <div className="leader-card">
                            <img src={leader1} alt="CEO" />
                            <div className="leader-info">
                                <h3>Rajesh Kumar</h3>
                                <span>Managing Director</span>
                                <p>Leading with 20+ years of industry vision.</p>
                            </div>
                        </div>
                        <div className="leader-card">
                            <img src={leader2} alt="Ops Director" />
                            <div className="leader-info">
                                <h3>Priya Sharma</h3>
                                <span>Operations Director</span>
                                <p>Driving operational excellence and efficiency.</p>
                            </div>
                        </div>
                        <div className="leader-card">
                            <img src={leader3} alt="Chief Engineer" />
                            <div className="leader-info">
                                <h3>Amit Singh</h3>
                                <span>Chief Engineer</span>
                                <p>Ensuring technical precision in every product.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="why-us-section section-padding bg-light">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Why Choose Global Cable Industries?</h2>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card-profile">Trusted by major industries</div>
                        <div className="feature-card-profile">Customized cable solutions</div>
                        <div className="feature-card-profile">Quick delivery network</div>
                        <div className="feature-card-profile">Strong after-sales support</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Profile;

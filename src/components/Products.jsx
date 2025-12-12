import React from 'react';
import './Products.css';
import copperImg from '../assets/copper.png';
import armouredImg from '../assets/armoured.png';
import spoolsImg from '../assets/spools.png';

const products = [
    { id: 1, title: 'Copper Cables', image: copperImg, desc: 'High conductivity pure copper cables for domestic and industrial use.' },
    { id: 2, title: 'Armoured Cables', image: armouredImg, desc: 'Robust steel-wire armoured cables for underground and heavy-duty applications.' },
    { id: 3, title: 'Flexible Wires', image: spoolsImg, desc: 'Multi-strand flexible wires for panel boards and internal wiring.' },
    { id: 4, title: 'Aluminium Cables', image: spoolsImg, desc: 'Cost-effective power distribution cables with high durability.' }, // Placeholder img
    { id: 5, title: 'Control Cables', image: copperImg, desc: 'Precision control cables for automation and signaling.' }, // Placeholder img
    { id: 6, title: 'High-Voltage Cables', image: armouredImg, desc: 'Designed for high-tension power transmission networks.' }, // Placeholder img
    { id: 7, title: 'Automotive Cables', image: spoolsImg, desc: 'Heat-resistant cables aimed for the automotive industry.' }, // Placeholder img
    { id: 8, title: 'Underground Cables', image: armouredImg, desc: 'Water and moisture resistant cables for subterranean use.' }, // Placeholder img
];

const Products = () => {
    return (
        <section id="products" className="products-section">
            <div className="container">
                <div className="section-title">
                    <h2>Our Product Range</h2>
                    <p>Engineered for diverse applications and exceptional durability</p>
                </div>

                <div className="product-grid">
                    {products.map((product) => (
                        <div className="product-card" key={product.id}>
                            <div className="product-image">
                                <img src={product.image} alt={product.title} />
                            </div>
                            <div className="product-info">
                                <h3>{product.title}</h3>
                                <p>{product.desc}</p>
                                <a href="#details" className="view-details">View Details &rarr;</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;

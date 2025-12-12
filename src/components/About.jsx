import { Link } from 'react-router-dom';
import './About.css';
import aboutImage from '../assets/about.png';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container about-container">
                <div className="about-text">
                    <h4 className="sub-heading">Who We Are</h4>
                    <h2>Manufacturing Excellence Since 2005</h2>
                    <div className="divider"></div>
                    <p>
                        Global Cable Industries is a trusted manufacturer of electrical, industrial, and customized cables built to international safety and performance standards.
                    </p>
                    <p>
                        With state-of-the-art production facilities and strict quality control, we serve sectors ranging from construction and power distribution to telecom, automotive, and engineering. Our commitment to innovation and sustainability drives us to deliver products that power the world efficiently.
                    </p>
                    <Link to="/home/detailpage" className="btn btn-primary">Learn More</Link>
                </div>
                <div className="about-image">
                    <img src={aboutImage} alt="Cable Manufacturing Factory" />
                    <div className="bg-pattern"></div>
                </div>
            </div>
        </section>
    );
};

export default About;

import { MessageSquare, Globe, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>
                            <span>TradeMinds</span> Academy
                        </h3>
                        <p>
                            Your trusted growth partner for MSMEs across Tamil Nadu. We don't just advise — we build with you.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#tools">Tools</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Resources</h4>
                        <ul>
                            <li><a href="#blog">Blog</a></li>
                            <li><a href="#tools">Free Tools</a></li>
                            <li><a href="#contact">Contact Us</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Contact</h4>
                        <ul>
                            <li><a href="tel:+918122176424">+91 81221 76424</a></li>
                            <li><a href="mailto:hello@trademindsacademy.in">Email Us</a></li>
                            <li><a>Coimbatore, TN</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 TradeMinds Academy. All rights reserved.</p>
                    <div className="footer-socials">
                        <a href="https://wa.me/918122176424" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageSquare size={18} /></a>
                        <a href="https://trademindsacademy.in" target="_blank" rel="noopener noreferrer" aria-label="Website"><Globe size={18} /></a>
                        <a href="tel:+918122176424" aria-label="Phone"><Phone size={18} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

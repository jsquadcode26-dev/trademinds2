import { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, phone, message } = formData;
        const text = `Hi, I'm ${name}. ${message} (Phone: ${phone})`;
        window.open(`https://wa.me/918122176424?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <section className="contact" id="contact">
            <div className="contact-bg-glow"></div>
            <div className="container">
                <div className="contact-card reveal-scale">
                    <div className="contact-info">
                        <span className="section-badge">Let's Connect</span>
                        <h2>
                            Ready to Talk?{' '}
                            <span className="gradient-text">Let's Build Together.</span>
                        </h2>
                        <p>
                            Get clarity. Get direction. No strings attached.
                            We'd love to hear from you — let's build your business, together.
                        </p>

                        <div className="contact-detail">
                            <div className="detail-icon"><Phone size={20} /></div>
                            <div>
                                <h4>Phone</h4>
                                <p>+91 81221 76424</p>
                            </div>
                        </div>
                        <div className="contact-detail">
                            <div className="detail-icon"><Mail size={20} /></div>
                            <div>
                                <h4>Email</h4>
                                <p>hello@trademindsacademy.in</p>
                            </div>
                        </div>
                        <div className="contact-detail">
                            <div className="detail-icon"><MapPin size={20} /></div>
                            <div>
                                <h4>Location</h4>
                                <p>Coimbatore, Tamil Nadu</p>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Your Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="you@company.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="+91 XXXXX XXXXX"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                placeholder="Tell us about your business challenge..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary">
                            <MessageSquare size={18} /> Send via WhatsApp
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;

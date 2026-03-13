import { Building2, GraduationCap, Banknote, Link, Handshake, Sun, Settings, Home as HomeIcon, HardHat } from 'lucide-react';
import './TrustMetrics.css';

const reasons = [
    {
        icon: <Building2 size={24} />,
        title: 'Built for Tier 2 & 3 MSMEs',
        desc: 'No metro jargon — real strategies for real business owners.',
    },
    {
        icon: <GraduationCap size={24} />,
        title: 'Expert-Backed Team',
        desc: 'Founded by Mr. Sam, backed by experts from Zoho, Technicolor, and Accenture.',
    },
    {
        icon: <Banknote size={24} />,
        title: '₹12,000 Crores Growth Unlocked',
        desc: 'Proven results across 250+ businesses in Tamil Nadu.',
    },
    {
        icon: <Link size={24} />,
        title: 'Fully Integrated System',
        desc: 'Coaching, marketing, CRM, hiring, training — all under one roof.',
    },
    {
        icon: <Handshake size={24} />,
        title: "We Don't Just Advise",
        desc: 'We roll up our sleeves and execute with you, every step of the way.',
    },
];

const clients = [
    { name: 'Triples Energy', desc: 'Solar Panel Company, Coimbatore', icon: <Sun size={28} /> },
    { name: 'VR Pumps', desc: 'Pump Manufacturing, Coimbatore', icon: <Settings size={28} /> },
    { name: 'VKV Realty', desc: 'Real Estate, Coimbatore', icon: <HomeIcon size={28} /> },
    { name: 'Kurinji Promoters', desc: 'Real Estate, Coimbatore', icon: <HardHat size={28} /> },
];

const TrustMetrics = () => {
    const marqueeClients = [...clients, ...clients, ...clients];

    return (
        <section className="trust">
            <div className="container">
                <div className="trust-header reveal">
                    <span className="section-badge">Why Us</span>
                    <h2 className="section-title">
                        Why MSMEs <span className="gradient-text">Trust TradeMinds</span>
                    </h2>
                    <p className="section-subtitle">
                        You don't need another consultant. You need a real partner who understands your market,
                        speaks your language, and walks the journey with you.
                    </p>
                </div>

                <div className="trust-reasons stagger-children">
                    {reasons.map((reason, i) => (
                        <div className="trust-reason" key={i}>
                            <div className="reason-icon">{reason.icon}</div>
                            <div>
                                <h4>{reason.title}</h4>
                                <p>{reason.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="clients-section reveal">
                    <h3>
                        Clients Who <span className="gradient-text">Trust Us</span>
                    </h3>
                    <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.95rem' }}>
                        From solar panels to real estate, food to manufacturing — TradeMinds is proud to be the growth partner for MSMEs across Tamil Nadu.
                    </p>
                    <div className="clients-marquee">
                        <div className="clients-track">
                            {marqueeClients.map((client, i) => (
                                <div className="client-card" key={i}>
                                    <div className="client-emoji">{client.icon}</div>
                                    <h4>{client.name}</h4>
                                    <p>{client.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustMetrics;

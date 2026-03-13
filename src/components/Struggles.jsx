import { TrendingDown, Briefcase, Users, Weight, RefreshCw, CheckCircle, MessageCircle, Home, Handshake, BarChart3 } from 'lucide-react';
import './Struggles.css';

const struggles = [
    { icon: <TrendingDown size={20} />, text: "Sales aren't growing the way you hoped." },
    { icon: <Briefcase size={20} />, text: "You're wearing every hat — from marketing to management." },
    { icon: <Users size={20} />, text: "There's no real team to support you." },
    { icon: <Weight size={20} />, text: "Every decision, every task... it all falls on your shoulders." },
    { icon: <RefreshCw size={20} />, text: "There's no clear system to grow." },
];

const solutions = [
    { icon: <CheckCircle size={20} />, text: 'Clear, step-by-step systems to grow your business.' },
    { icon: <MessageCircle size={20} />, text: 'Full support in Tamil — nothing is lost in translation.' },
    { icon: <Home size={20} />, text: 'Branding to hiring, CRM to training — all under one roof.' },
    { icon: <Handshake size={20} />, text: "A trusted team by your side — not just advice, we execute." },
    { icon: <BarChart3 size={20} />, text: 'Data-driven strategies tailored for Tier 2 & 3 MSMEs.' },
];

const Struggles = () => {
    return (
        <section className="struggles" id="about">
            <div className="struggles-bg-glow"></div>
            <div className="container">
                <div className="struggles-header reveal">
                    <span className="section-badge">Why TradeMinds?</span>
                    <h2 className="section-title">
                        From <span className="gradient-text">Struggles</span> to Systems
                    </h2>
                    <p className="section-subtitle">
                        We understand the challenges MSME owners face — and we've built the exact systems to solve them.
                    </p>
                </div>

                <div className="struggles-grid">
                    <div className="reveal-left">
                        <div className="struggles-column-title">
                            <span className="icon pain-icon"><TrendingDown size={20} /></span>
                            The Struggles You Face
                        </div>
                        {struggles.map((item, i) => (
                            <div className="struggle-card" key={i}>
                                <span className="card-icon">{item.icon}</span>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="reveal-right">
                        <div className="struggles-column-title">
                            <span className="icon solution-icon"><CheckCircle size={20} /></span>
                            How TradeMinds Helps
                        </div>
                        {solutions.map((item, i) => (
                            <div className="solution-card" key={i}>
                                <span className="card-icon">{item.icon}</span>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Struggles;

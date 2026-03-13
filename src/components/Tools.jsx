import { Map, Home as HomeIcon, Users, FlaskConical, FileText, FilePen, Target, ClipboardList, Gem, Search, Phone } from 'lucide-react';
import './Tools.css';

const tools = [
    { icon: <Map size={24} />, title: 'Growth Blueprint', desc: 'A big-picture plan to help you grow faster, without burning out.' },
    { icon: <HomeIcon size={24} />, title: 'Real Estate Audit', desc: "If you're into plotting or villas, this helps spot what's blocking your bookings." },
    { icon: <Users size={24} />, title: 'Team Strength Check', desc: "Not sure if your team's working well? This tool gives instant clarity." },
    { icon: <FlaskConical size={24} />, title: 'Business Model Checker', desc: 'Use this before you invest time or money into any new idea.' },
    { icon: <FileText size={24} />, title: 'Appointment Letter Maker', desc: 'Send out clean, professional offer letters without hunting for formats.' },
    { icon: <FilePen size={24} />, title: 'JD Builder', desc: 'Make hiring easier with clear and targeted job descriptions.' },
    { icon: <Target size={24} />, title: 'Employee Role Clarity', desc: "Helps your team know exactly what's expected of them — no confusion." },
    { icon: <ClipboardList size={24} />, title: 'Company Policy Drafts', desc: "Want to sound like a real company? We've got basic HR policies ready." },
    { icon: <Gem size={24} />, title: 'Value Proposition Helper', desc: 'Craft a message that clicks with your ideal customers.' },
    { icon: <Search size={24} />, title: 'Niche Finder', desc: "Wondering if you're even selling to the right people? This helps figure that out." },
];

const Tools = () => {
    return (
        <section className="tools" id="tools">
            <div className="tools-bg-glow"></div>
            <div className="container">
                <div className="tools-header reveal">
                    <span className="section-badge">Free Resources</span>
                    <h2 className="section-title">
                        Tools That <span className="gradient-text">Actually Help</span>
                    </h2>
                    <p className="section-subtitle">
                        Running a business can feel like juggling fire. That's exactly why we've created simple, powerful tools to make things easier.
                    </p>
                </div>

                <div className="tools-intro reveal">
                    <p>
                        These aren't generic templates — they're real-world resources we use with our own clients.
                        Whether you're stuck on hiring, struggling with sales, or just don't know what's missing… we've got something that can help.
                    </p>
                </div>

                <div className="tools-grid stagger-children">
                    {tools.map((tool, i) => (
                        <div className="tool-card" key={i}>
                            <div className="tool-icon">{tool.icon}</div>
                            <h4>{tool.title}</h4>
                            <p>{tool.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="tools-cta reveal">
                    <h3>Want to Try Any of These?</h3>
                    <p>Just message us. Tell us what you're struggling with, and we'll point you to the right tool to fix it.</p>
                    <a href="tel:+918122176424" className="btn-primary"><Phone size={18} /> Talk to Us</a>
                </div>
            </div>
        </section>
    );
};

export default Tools;

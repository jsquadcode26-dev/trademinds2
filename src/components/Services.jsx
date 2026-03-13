import { Compass, Palette, BarChart3, Bot, Users, BookOpen, Wrench, TrendingUp } from 'lucide-react';
import './Services.css';

const services = [
    {
        icon: <Compass size={28} />,
        title: 'Growth Guide™',
        subtitle: 'Business Coaching & Consulting',
        desc: 'We become your business co-pilot — guiding you through monthly reviews, team planning, and hands-on execution strategies.',
    },
    {
        icon: <Palette size={28} />,
        title: 'Brand Build™',
        subtitle: 'Complete Marketing System',
        desc: 'From logo to lead generation, we set up your entire marketing engine — brochure, catalog, website, content, ads and a 6-month plan.',
    },
    {
        icon: <BarChart3 size={28} />,
        title: 'Sales Accelerator™',
        subtitle: 'Sales Process & Training',
        desc: 'Build a repeatable sales process that converts leads consistently, with training tailored to your team and market.',
    },
    {
        icon: <Bot size={28} />,
        title: 'CRM & Automation',
        subtitle: 'Systems That Work For You',
        desc: 'Set up CRM tools and automations so your follow-ups, reminders, and lead tracking run on auto-pilot.',
    },
    {
        icon: <Users size={28} />,
        title: 'Team Builder™',
        subtitle: 'Hiring & HR Systems',
        desc: 'From creating JDs to onboarding, we help you hire the right people and build a team that drives growth.',
    },
    {
        icon: <BookOpen size={28} />,
        title: 'Skill Forge™',
        subtitle: 'Team Training & Development',
        desc: 'Upskill your team with practical, role-specific training programs that improve performance and retention.',
    },
    {
        icon: <Wrench size={28} />,
        title: 'Ops Engine™',
        subtitle: 'Operations & Process Design',
        desc: 'Streamline your day-to-day operations with SOPs, checklists, and process maps that bring order to chaos.',
    },
    {
        icon: <TrendingUp size={28} />,
        title: 'Scale Strategy™',
        subtitle: 'Long-term Growth Planning',
        desc: 'Design a 1-3 year roadmap to scale your business sustainably, with clear milestones and accountability.',
    },
];

const Services = () => {
    return (
        <section className="services" id="services">
            <div className="services-bg-glow"></div>
            <div className="container">
                <div className="services-header reveal">
                    <span className="section-badge">What We Do</span>
                    <h2 className="section-title">
                        Our 8 Core <span className="gradient-text">Growth Services</span>
                    </h2>
                    <p className="section-subtitle">
                        At TradeMinds Academy, we don't just consult — we build with you. Here's how we support MSMEs at every stage of growth.
                    </p>
                </div>

                <div className="services-grid stagger-children">
                    {services.map((service, i) => (
                        <div className="service-card" key={i}>
                            <span className="service-number">0{i + 1}</span>
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p><strong>{service.subtitle}</strong></p>
                            <p style={{ marginTop: '8px' }}>{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

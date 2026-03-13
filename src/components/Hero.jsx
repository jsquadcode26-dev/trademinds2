import { useEffect, useRef, useState } from 'react';
import './Hero.css';

const Hero = () => {
    const [counts, setCounts] = useState({ businesses: 0, crores: 0, services: 0 });
    const statsRef = useRef(null);
    const animated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !animated.current) {
                    animated.current = true;
                    animateCounters();
                }
            },
            { threshold: 0.5 }
        );

        if (statsRef.current) observer.observe(statsRef.current);
        return () => observer.disconnect();
    }, []);

    const animateCounters = () => {
        const targets = { businesses: 250, crores: 12000, services: 8 };
        const duration = 2000;
        const startTime = Date.now();

        const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setCounts({
                businesses: Math.floor(eased * targets.businesses),
                crores: Math.floor(eased * targets.crores),
                services: Math.floor(eased * targets.services),
            });

            if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
    };

    return (
        <section className="hero" id="home">
            <div className="hero-bg">
                <div className="hero-orb hero-orb-1"></div>
                <div className="hero-orb hero-orb-2"></div>
                <div className="hero-orb hero-orb-3"></div>
                <div className="hero-grid"></div>
            </div>

            <div className="container hero-content">
                <div className="hero-badge reveal">
                    <span className="pulse-dot"></span>
                    Trusted Growth Partner for MSMEs
                </div>

                <h1 className="hero-title reveal">
                    Scale Your Business
                    <span className="highlight">Faster &amp; Smarter</span>
                </h1>

                <p className="hero-description reveal">
                    We give you clear, step-by-step systems to grow your business. From branding
                    to hiring, CRM to training — we handle it all under one roof, fully supported in Tamil.
                </p>

                <div className="hero-actions reveal">
                    <a href="tel:+918122176424" className="btn-primary">
                        Get Started Today
                    </a>
                    <a href="#services" className="btn-secondary">
                        Explore Services
                    </a>
                </div>

                <div className="hero-stats reveal" ref={statsRef}>
                    <div className="hero-stat">
                        <div className="hero-stat-number">{counts.businesses}+</div>
                        <div className="hero-stat-label">Businesses Served</div>
                    </div>
                    <div className="hero-stat">
                        <div className="hero-stat-number">₹{counts.crores.toLocaleString()}Cr+</div>
                        <div className="hero-stat-label">Growth Unlocked</div>
                    </div>
                    <div className="hero-stat">
                        <div className="hero-stat-number">{counts.services}</div>
                        <div className="hero-stat-label">Core Services</div>
                    </div>
                </div>
            </div>

            <div className="hero-scroll-indicator">
                <span>Scroll</span>
                <div className="scroll-line"></div>
            </div>
        </section>
    );
};

export default Hero;

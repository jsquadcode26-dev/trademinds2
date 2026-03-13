import { Rocket, ArrowRight } from 'lucide-react';
import './Accelerator.css';

const Accelerator = () => {
    return (
        <section className="accelerator">
            <div className="container">
                <div className="accelerator-card reveal-scale">
                    <div className="accelerator-orb accelerator-orb-1"></div>
                    <div className="accelerator-orb accelerator-orb-2"></div>

                    <h2>
                        Accelerate Business Growth with{' '}
                        <span className="gradient-text">TradeMinds Academy's Expert Systems</span>
                    </h2>

                    <p>
                        Trademinds Academy provides a comprehensive profit acceleration system designed to scale
                        businesses through specialized sales training, marketing strategies, and operational automation.
                        Our process begins with a 360-degree diagnosis to identify bottlenecks, followed by the creation
                        of custom growth plans focused on marketing, sales, HR, and team capacity.
                    </p>

                    <div className="accelerator-founder">
                        <div className="founder-avatar">S</div>
                        <span>Led by specialist <strong>Mr. Sam</strong> — your dedicated growth partner</span>
                    </div>

                    <div className="accelerator-actions">
                        <a href="tel:+918122176424" className="btn-primary"><Rocket size={18} /> Start Growing Today</a>
                        <a href="#contact" className="btn-secondary">Schedule a Call <ArrowRight size={16} /></a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Accelerator;

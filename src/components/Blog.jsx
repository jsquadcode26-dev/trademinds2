import { TrendingUp, Bot, Users, Home as HomeIcon } from 'lucide-react';
import './Blog.css';

const blogPosts = [
    {
        icon: <TrendingUp size={28} />,
        title: 'Tips to Scale Your Business Without Burning Out',
        desc: 'Proven ideas that help you grow sustainably — even in Tier 2 & 3 markets.',
        tag: 'Growth',
    },
    {
        icon: <Bot size={28} />,
        title: 'Build a Sales Process That Works on Auto-Pilot',
        desc: 'Learn how to stop chasing leads and start converting them consistently.',
        tag: 'Sales',
    },
    {
        icon: <Users size={28} />,
        title: 'Hiring & Team Management That Actually Works',
        desc: 'No fluff, just clear guidance on building a strong, dependable team.',
        tag: 'HR',
    },
    {
        icon: <HomeIcon size={28} />,
        title: 'Real Estate Sales Tactics for Plot & Villa Promoters',
        desc: "Learn what's working right now to drive bookings in competitive markets.",
        tag: 'Real Estate',
    },
];

const Blog = () => {
    return (
        <section className="blog" id="blog">
            <div className="container">
                <div className="blog-header reveal">
                    <span className="section-badge">Insights</span>
                    <h2 className="section-title">
                        Insights That <span className="gradient-text">Help You Grow</span>
                    </h2>
                    <p className="section-subtitle">
                        Not just theory. Not just trends. Our blog is packed with real, practical advice
                        for MSMEs who want to scale the smart way.
                    </p>
                </div>

                <div className="blog-grid stagger-children">
                    {blogPosts.map((post, i) => (
                        <div className="blog-card" key={i}>
                            <div className="blog-icon">{post.icon}</div>
                            <h4>{post.title}</h4>
                            <p>{post.desc}</p>
                            <span className="blog-tag">{post.tag}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;

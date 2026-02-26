import React from 'react';
import { Home, Download, Share2, Briefcase } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Results: React.FC = () => {
    const location = useLocation();
    const { recommendation } = location.state || { recommendation: "Software Engineer" };

    const getDescription = (rec: string) => {
        switch (rec) {
            case "Software Engineer":
                return "You have a natural aptitude for logical reasoning and technical problem-solving. A career in software development would allow you to build innovative solutions and continuously learn new technologies.";
            case "Data Scientist":
                return "Your analytical mind and interest in patterns make you a great fit for data science. You would excel at uncovering insights from complex datasets to drive decision-making.";
            case "Project Manager":
                return "Your strong organizational skills and collaborative nature suggest a career in project management. or leadership. You are great at coordinating people and resources to achieve goals.";
            case "UX Designer":
                return "Your creative problem-solving and focus on user experience make you ideal for UX design. You would thrive in roles where you can bridge the gap between technology and human needs.";
            default:
                return "Your assessment shows a versatile range of skills. Explore various roles in technology and management to find your perfect niche.";
        }
    };

    return (
        <div className="container" style={{ textAlign: 'center' }}>
            <main style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ marginTop: '4rem', fontSize: '3rem' }}>Your Career Roadmap</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.2rem' }}>
                    Based on your strengths and preferences, here is our top recommendation.
                </p>

                <div className="glass-card" style={{ textAlign: 'left', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}>
                        <Briefcase size={200} />
                    </div>

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <span style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', padding: '0.5rem 1rem', borderRadius: '2rem', fontSize: '0.9rem', fontWeight: 'bold' }}>
                            TOP MATCH
                        </span>
                        <h2 style={{ color: '#818cf8', fontSize: '2.5rem', margin: '1rem 0' }}>{recommendation}</h2>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-main)', marginBottom: '2rem' }}>
                            {getDescription(recommendation)}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                            <button className="btn btn-primary">
                                View Learning Path
                            </button>
                            <button className="btn" style={{ border: '1px solid var(--glass-border)' }}>
                                <Download size={18} /> Download Report
                            </button>
                            <button className="btn" style={{ border: '1px solid var(--glass-border)' }}>
                                <Share2 size={18} /> Share Results
                            </button>
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    <div className="glass-card" style={{ padding: '1.5rem' }}>
                        <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Growth Potential</h4>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>High</div>
                    </div>
                    <div className="glass-card" style={{ padding: '1.5rem' }}>
                        <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Difficulty Level</h4>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Moderate</div>
                    </div>
                    <div className="glass-card" style={{ padding: '1.5rem' }}>
                        <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Avg. Starting Salary</h4>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>$85k+</div>
                    </div>
                </div>

                <div style={{ marginTop: '4rem' }}>
                    <Link to="/" className="btn" style={{ color: 'var(--text-muted)' }}>
                        <Home size={18} /> Return Home
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default Results;

import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Target, Award } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="container">
      <header className="nav">
        <div className="nav-brand">CareerWise</div>
        <Link to="/admin" className="btn" style={{ color: 'var(--text-muted)' }}>Admin Login</Link>
      </header>

      <main style={{ marginTop: '4rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
          Discover Your <span style={{ color: '#818cf8' }}>Perfect Career</span> Path
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '800px', marginInline: 'auto' }}>
          Our AI-powered assessment tools help you understand your strengths, preferences, and skills to guide you toward a fulfilling career.
        </p>

        <Link to="/assessment" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2.5rem' }}>
          Take Assessment <Rocket size={20} />
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '6rem' }}>
          <div className="glass-card">
            <Target size={40} color="#818cf8" style={{ marginBottom: '1rem' }} />
            <h3>Personality Test</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Understand how your personality traits align with different work environments.</p>
          </div>
          <div className="glass-card">
            <Rocket size={40} color="#c084fc" style={{ marginBottom: '1rem' }} />
            <h3>Skills Evaluation</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Identify your core competencies and areas for growth.</p>
          </div>
          <div className="glass-card">
            <Award size={40} color="#f472b6" style={{ marginBottom: '1rem' }} />
            <h3>Smart Recommendations</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Receive tailored career paths based on your unique profile.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;

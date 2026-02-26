import React from 'react';
import { Settings, Users, Database, Plus, Edit2, Trash2, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
    const stats = [
        { label: 'Total Assessments', value: '1,284', icon: <Database size={20} />, color: '#818cf8' },
        { label: 'Active Students', value: '856', icon: <Users size={20} />, color: '#c084fc' },
        { label: 'Avg. Score', value: '78%', icon: <TrendingUp size={20} />, color: '#f472b6' }
    ];

    const tests = [
        { id: 1, name: 'Career Interest Survey', questions: 12, status: 'Active' },
        { id: 2, name: 'Skill Proficiency Test', questions: 25, status: 'Draft' },
        { id: 3, name: 'Personality Alignment', questions: 15, status: 'Active' }
    ];

    return (
        <div className="container">
            <header className="nav">
                <div className="nav-brand">CareerWise Admin</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Welcome, Admin</span>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>A</div>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem', marginTop: '3rem' }}>
                <aside className="glass-card" style={{ height: 'fit-content', padding: '1.5rem' }}>
                    <nav style={{ display: 'grid', gap: '0.5rem' }}>
                        <a href="#" className="btn" style={{ background: 'var(--primary)', color: 'white', justifyContent: 'flex-start' }}><Database size={18} /> Assessments</a>
                        <a href="#" className="btn" style={{ color: 'var(--text-muted)', justifyContent: 'flex-start' }}><Users size={18} /> Students</a>
                        <a href="#" className="btn" style={{ color: 'var(--text-muted)', justifyContent: 'flex-start' }}><TrendingUp size={18} /> Analytics</a>
                        <a href="#" className="btn" style={{ color: 'var(--text-muted)', justifyContent: 'flex-start' }}><Settings size={18} /> Settings</a>
                    </nav>
                </aside>

                <main>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                        {stats.map((stat, i) => (
                            <div key={i} className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ padding: '0.75rem', borderRadius: '0.75rem', background: `${stat.color}22`, color: stat.color }}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{stat.label}</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stat.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="glass-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2>Assessment Management</h2>
                            <button className="btn btn-primary"><Plus size={18} /> Create New</button>
                        </div>

                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', color: 'var(--text-muted)', borderBottom: '1px solid var(--glass-border)' }}>
                                    <th style={{ padding: '1rem' }}>Test Name</th>
                                    <th style={{ padding: '1rem' }}>Questions</th>
                                    <th style={{ padding: '1rem' }}>Status</th>
                                    <th style={{ padding: '1rem' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tests.map((test) => (
                                    <tr key={test.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                        <td style={{ padding: '1rem', fontWeight: '500' }}>{test.name}</td>
                                        <td style={{ padding: '1rem' }}>{test.questions}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '1rem',
                                                fontSize: '0.8rem',
                                                background: test.status === 'Active' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(234, 179, 8, 0.2)',
                                                color: test.status === 'Active' ? '#4ade80' : '#facc15'
                                            }}>
                                                {test.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button className="btn" style={{ padding: '0.5rem', color: 'var(--text-muted)' }}><Edit2 size={16} /></button>
                                                <button className="btn" style={{ padding: '0.5rem', color: '#ef4444' }}><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;

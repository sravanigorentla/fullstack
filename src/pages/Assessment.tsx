import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Question {
    id: number;
    text: string;
    type: 'personality' | 'skill';
    options: { text: string; value: string; category: string }[];
}

const questions: Question[] = [
    {
        id: 1,
        text: "Which environment do you prefer working in?",
        type: 'personality',
        options: [
            { text: "Fast-paced and dynamic", value: "dynamic", category: "Software Engineer" },
            { text: "Quiet and focused", value: "focused", category: "Data Scientist" },
            { text: "Collaborative and social", value: "social", category: "Project Manager" },
            { text: "Structured and orderly", value: "structured", category: "Systems Analyst" }
        ]
    },
    {
        id: 2,
        text: "What kind of problems do you enjoy solving most?",
        type: 'skill',
        options: [
            { text: "Technical or logical puzzles", value: "logic", category: "Software Engineer" },
            { text: "Analyzing patterns and data", value: "data", category: "Data Scientist" },
            { text: "Organizing people and schedules", value: "people", category: "Project Manager" },
            { text: "Designing user experiences", value: "design", category: "UX Designer" }
        ]
    },
    {
        id: 3,
        text: "How do you feel about learning new technologies?",
        type: 'personality',
        options: [
            { text: "I love it and do it constantly", value: "high", category: "Software Engineer" },
            { text: "I like it when it's necessary for work", value: "medium", category: "IT Consultant" },
            { text: "I prefer sticking to what I know well", value: "low", category: "Quality Assurance" }
        ]
    }
];

const Assessment: React.FC = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});

    const handleSelect = (questionId: number, value: string) => {
        setAnswers({ ...answers, [questionId]: value });
    };

    const nextStep = () => {
        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            // Calculate most frequent category
            const counts: Record<string, number> = {};
            Object.entries(answers).forEach(([qId, val]) => {
                const question = questions.find(q => q.id === parseInt(qId));
                const option = question?.options.find(o => o.value === val);
                if (option?.category) {
                    counts[option.category] = (counts[option.category] || 0) + 1;
                }
            });

            const topCategory = Object.entries(counts).reduce((a, b) => (a[1] > b[1] ? a : b))[0];

            navigate('/results', { state: { recommendation: topCategory } });
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        } else {
            navigate('/');
        }
    };

    const currentQuestion = questions[currentStep];
    const progress = ((currentStep + 1) / questions.length) * 100;

    return (
        <div className="container">
            <div style={{ maxWidth: '800px', margin: '4rem auto' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                        <span>Question {currentStep + 1} of {questions.length}</span>
                        <span>{Math.round(progress)}% Complete</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', background: 'var(--glass-bg)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary)', transition: 'width 0.3s ease' }} />
                    </div>
                </div>

                <div className="glass-card">
                    <h2 style={{ marginBottom: '2.5rem' }}>{currentQuestion.text}</h2>

                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {currentQuestion.options.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => handleSelect(currentQuestion.id, option.value)}
                                className={`btn`}
                                style={{
                                    justifyContent: 'flex-start',
                                    padding: '1.5rem',
                                    border: answers[currentQuestion.id] === option.value ? '2px solid var(--primary)' : '1px solid var(--glass-border)',
                                    background: answers[currentQuestion.id] === option.value ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                    color: 'white'
                                }}
                            >
                                <div style={{
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '50%',
                                    border: '2px solid',
                                    borderColor: answers[currentQuestion.id] === option.value ? 'var(--primary)' : 'var(--glass-border)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginRight: '1rem'
                                }}>
                                    {answers[currentQuestion.id] === option.value && <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)' }} />}
                                </div>
                                {option.text}
                            </button>
                        ))}
                    </div>

                    <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'space-between' }}>
                        <button onClick={prevStep} className="btn" style={{ color: 'var(--text-muted)' }}>
                            <ArrowLeft size={18} /> Back
                        </button>
                        <button
                            onClick={nextStep}
                            disabled={!answers[currentQuestion.id]}
                            className="btn btn-primary"
                            style={{ opacity: !answers[currentQuestion.id] ? 0.5 : 1 }}
                        >
                            {currentStep === questions.length - 1 ? 'Finish' : 'Next'} <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Assessment;

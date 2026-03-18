import { Terminal as TerminalIcon } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';

interface TerminalProps {
    onClose: () => void;
}

type Command = {
    input: string;
    output: string[];
};

const commands: Record<string, string[]> = {
    help: [
        'Available commands:',
        '  about       - Learn about Prashant',
        '  skills      - View technical skills',
        '  projects    - List recent projects',
        '  education   - Educational background',
        '  contact     - Get contact information',
        '  experience  - Work experience',
        '  socials     - Social media links',
        '  clear       - Clear terminal',
        '  help        - Show this help message',
    ],
    about: [
        'Tarun Rajput',
        '─────────────────────────────────',
        'Cloud Computing & DevOps Enthusiast',
        '',
        'I work with data to turn messy, real-world problems into',
        'clear, usable insights. My focus is on data analysis,',
        'machine learning, and building reliable systems.',
        '',
        'I love bringing ideas to life through creativity,',
        'constantly learning new technologies to solve',
        'challenging problems.',
    ],
    skills: [
        'Technical Skills',
        '─────────────────────────────────',
        '',
        '📘 Programming Languages:',
        '   Python, C++, SQL, Java, HTML/CSS',
        '',
        '📊 Data Science & ML:',
        '   NumPy, Pandas, Matplotlib, Scikit-learn',
        '   Excel, Power BI',
        '',
        '🗄️ Backend & Databases:',
        '   FastAPI, Django, PostgreSQL, SQLAlchemy',
        '   Pydantic, Alembic, SQLite',
        '',
        '🛠️ Tools & DevOps:',
        '   Git, GitHub, Docker, Kubernetes, Terraform, Ubuntu',
    ],
    projects: [
        'Recent Projects',
        '─────────────────────────────────',
        '',
        '1. Ames Housing Price Prediction',
        '   → ML model with comprehensive preprocessing',
        '   → Tech: Python, Pandas, NumPy, Scikit-learn',
        '   → Kaggle Competition Project',
        '',
        '2. EV Charging Infrastructure Analysis',
        '   → Interactive Power BI dashboard',
        '   → Tech: Power BI, Data Analysis, Data Viz',
        '   → Live Dashboard Available',
        '',
        '3. Todo API with FastAPI',
        '   → RESTful API with JWT authentication',
        '   → Tech: FastAPI, PostgreSQL, Docker',
        '   → Deployed on Render',
        '',
        '4. Electric Vehicle Market Analysis',
        '   → Excel-based analysis dashboard',
        '   → Tech: Excel, Pivot Tables, Data Viz',
        '   → Government Dataset Analysis',
    ],
    education: [
        'Education',
        '─────────────────────────────────',
        '',
        '🎓 B.Tech in Computer Science',
        '   LPU, Punjab',
        '   2023 - 2027 (Current)',
        '   Specializing in Cloud Computing & DevOps',
        '',
        '🎓 (+2) CBSE - Science Stream',
        '   Vivekanand Vidyapeeth School, Uttarpradesh',
        '   2021 - 2023',
        '   Mathematics & Computer Science',
        '',
        '📚 Recent Certifications:',
        '   • Introduction to Internet of Things - NPTEL (Oct 2025)',
        '   • The Complete Python Bootcamp - Udemy (Feb 2024)',
        '   • Java Course - DevTown (Jan 2026)',
        '   • Packet Switching Networks - Coursera (Oct 2024)',
        '   • Computer Networking - Google (Sep 2024)',
    ],
    contact: [
        'Contact Information',
        '─────────────────────────────────',
        '',
        '📧 Email: tarunrajput.8606@gmail.com',
        '📱 Phone: +91 79869 32332',
        '📍 Location: UttarPradesh, Kannauj, India',
        '',
        '🔗 Social Links:',
        '   GitHub:   github.com/TarunUk',
        '   LinkedIn: linkedin.com/in/tarunrajput123',
        '',
        '💡 Status: Available for projects and collaborations',
    ],
    experience: [
      'Experience & Work',
      '─────────────────────────────────',
      '',
      '💼 Summer Training',
      '   Board Infinity',
      '   Jun/July 2024',
      '   → Learned Python fundamentals and core programming concepts',
      '   → Hands-on practice with problem solving and coding logic',
      '   → Built a strong foundation in programming basics',
      '',
      '🚀 Currently Working On:',
      '   • Cloud computing projects (AWS, Serverless)',
      '   • Automation and backend development',
      '   • Building real-world applications',
      '',
      '✅ Available For:',
      '   • Internships',
      '   • Entry-level roles',
      '   • Collaborative projects',
    ],
    socials: [
        'Social Media & Links',
        '─────────────────────────────────',
        '',
        '🐙 GitHub',
        '   github.com/TarunUk',
        '',
        '💼 LinkedIn',
        '   linkedin.com/in/tarunrajput123',
        '',
        '📧 Email',
        '   tarunrajput.8606@gmail.com',
        '',
        '🌐 Portfolio',
        '   You\'re already here! 😊',
    ],
};

export function Terminal({ onClose }: TerminalProps) {
    const [history, setHistory] = useState<Command[]>([
        {
            input: '',
            output: [
                'Welcome to Tarun Rajput\ Portfolio Terminal v1.0',
                'Type "help" for available commands.',
                '',
            ],
        },
    ]);
    const [currentInput, setCurrentInput] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const terminalRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Smooth entrance animation
    useEffect(() => {
        requestAnimationFrame(() => {
            setIsVisible(true);
        });
    }, []);

    // Auto-scroll with smooth behavior
    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTo({
                top: terminalRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [history]);

    // Keep input focused
    useEffect(() => {
        const timer = setTimeout(() => {
            inputRef.current?.focus();
        }, 100);
        return () => clearTimeout(timer);
    }, [history]);

    const handleCommand = useCallback((cmd: string) => {
        const trimmedCmd = cmd.trim().toLowerCase();

        if (trimmedCmd === 'clear') {
            setHistory([]);
            return;
        }

        let output: string[];

        if (trimmedCmd === '') {
            output = [];
        } else if (commands[trimmedCmd]) {
            output = commands[trimmedCmd];
        } else {
            output = [
                `Command not found: ${trimmedCmd}`,
                'Type "help" for available commands.',
            ];
        }

        setHistory(prev => [...prev, { input: cmd, output }]);
    }, []);

    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        if (currentInput.trim()) {
            handleCommand(currentInput);
            setCurrentInput('');
        }
    }, [currentInput, handleCommand]);

    const handleTerminalClick = useCallback(() => {
        inputRef.current?.focus();
    }, []);

    const handleClose = useCallback(() => {
        setIsVisible(false);
        setTimeout(onClose, 200);
    }, [onClose]);

    return (
        <div
            className={`fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-200 ${isVisible ? 'opacity-100' : 'opacity-0'
                }`}
            onClick={handleClose}
        >
            <div
                className={`bg-gray-900 rounded-xl w-full max-w-3xl shadow-2xl border border-gray-700/50 overflow-hidden transform transition-all duration-200 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
                    }`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Terminal Header */}
                <div className="bg-gray-800/90 px-4 py-3 flex items-center justify-between border-b border-gray-700/50 backdrop-blur-sm">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleClose}
                            className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-colors duration-150 active:scale-95"
                            aria-label="Close terminal"
                        />
                        <button
                            className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-600 transition-colors duration-150 active:scale-95"
                            aria-label="Minimize"
                        />
                        <button
                            className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-600 transition-colors duration-150 active:scale-95"
                            aria-label="Maximize"
                        />
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm select-none">
                        <TerminalIcon className="w-4 h-4" />
                        <span>terminal</span>
                    </div>
                    <div className="w-16" />
                </div>

                {/* Terminal Body */}
                <div
                    ref={terminalRef}
                    onClick={handleTerminalClick}
                    className="bg-gray-950 text-green-400 font-mono text-sm p-6 h-[500px] overflow-y-auto cursor-text scroll-smooth overscroll-contain"
                    style={{
                        scrollbarWidth: 'thin',
                        scrollbarColor: '#4b5563 transparent'
                    }}
                >
                    {/* Command History */}
                    {history.map((cmd, i) => (
                        <div key={i} className="mb-4 animate-in fade-in duration-150">
                            {cmd.input && (
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-blue-400 select-none">➜</span>
                                    <span className="text-purple-400 select-none">~</span>
                                    <span className="text-white">{cmd.input}</span>
                                </div>
                            )}
                            {cmd.output.map((line, j) => (
                                <div key={j} className="text-gray-300 pl-6 leading-relaxed">
                                    {line}
                                </div>
                            ))}
                        </div>
                    ))}

                    {/* Current Input */}
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                        <span className="text-blue-400 select-none">➜</span>
                        <span className="text-purple-400 select-none">~</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={currentInput}
                            onChange={(e) => setCurrentInput(e.target.value)}
                            className="flex-1 bg-transparent outline-none text-white caret-green-400"
                            spellCheck="false"
                            autoComplete="off"
                            autoCorrect="off"
                            autoCapitalize="off"
                        />
                    </form>
                </div>
            </div>

            <style>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(-4px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .animate-in {
                    animation: fade-in 150ms ease-out;
                }

                /* Custom scrollbar for webkit browsers */
                div::-webkit-scrollbar {
                    width: 8px;
                }
                
                div::-webkit-scrollbar-track {
                    background: transparent;
                }
                
                div::-webkit-scrollbar-thumb {
                    background: #4b5563;
                    border-radius: 4px;
                }
                
                div::-webkit-scrollbar-thumb:hover {
                    background: #6b7280;
                }
            `}</style>
        </div>
    );
}
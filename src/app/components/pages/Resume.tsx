import { Download, GraduationCap, Briefcase, Award, Code, Calendar } from 'lucide-react';
import { useState } from 'react';

type Tab = 'education' | 'experience' | 'skills' | 'certifications';

const tagColors: Record<string, string> = {
    Python: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    Cpp: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    SQL: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    Java: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    JavaScript: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    NumPy: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    Excel: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    "Scikit-learn": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    Matplotlib: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    Pandas: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    "Power BI": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    AWS: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
    Kubernetes: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
    Azure: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
    Linux: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
    CSS: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
    HTML: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
    GitHub: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
    Docker: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
    Jenkins: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    Git: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
};

const getTagColor = (tag: string) => tagColors[tag] || "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";

export function Resume() {
    const [activeTab, setActiveTab] = useState<Tab>('education');

    const handleDownloadResume = () => {
        window.open('/assets/taruncvsep.pdf', '_blank');
    };

    const tabs = [
        { id: 'education' as Tab, label: 'Education', icon: <GraduationCap className="w-3.5 h-3.5" /> },
        { id: 'experience' as Tab, label: 'Experience', icon: <Briefcase className="w-3.5 h-3.5" /> },
        { id: 'skills' as Tab, label: 'Skills', icon: <Code className="w-3.5 h-3.5" /> },
        { id: 'certifications' as Tab, label: 'Certifications', icon: <Award className="w-3.5 h-3.5" /> },
    ];

    return (
        <main className="flex-1 overflow-auto bg-white dark:bg-gray-900">
            <div className="max-w-[1000px] mx-auto px-6 py-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl mb-2 text-gray-900 dark:text-white">Resume</h1>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">My professional journey</p>
                    </div>
                    <button
                        onClick={handleDownloadResume}
                        className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-blue-500 transition-all duration-300 text-sm shadow-md hover:shadow-lg"
                    >
                        <Download className="w-4 h-4" />
                        Download Resume
                    </button>
                </div>

                <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm transition-all ${activeTab === tab.id
                                ? 'text-purple-600 dark:text-purple-400 border-b-2 border-purple-600 dark:border-purple-400 font-semibold'
                                : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                                }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="space-y-4">
                    {activeTab === 'education' && (
                        <div className="space-y-3">
                            <div className="relative border-l-4 border-blue-500 pl-6 pb-4">
                                <div className="absolute left-[-10px] top-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-900"></div>
                                <div className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-gray-800 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-4 hover:border-blue-500 transition-all duration-300">
                                    <div className="flex items-start justify-between mb-1">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">B.Tech in Computer Science</h3>
                                        <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full text-xs font-bold">
                                            Current
                                        </span>
                                    </div>
                                    <p className="text-blue-600 dark:text-blue-400 mb-2 font-mono text-xs flex items-center gap-1.5">
                                        <Calendar className="w-3 h-3" />
                                        LPU, Punjab • 2023 - 2027
                                    </p>
                                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                                        Pursuing a specialization in Cloud Computing and DevOps, with a strong foundation in cloud infrastructure, containerization, CI/CD automation, deployment, and scalable application management. Exploring technologies such as AWS, Docker, Kubernetes, and Jenkins.
                                    </p>
                                </div>
                            </div>

                            <div className="relative border-l-4 border-gray-300 dark:border-gray-600 pl-6 pb-4">
                                <div className="absolute left-[-10px] top-0 w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                                <div className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-gray-800 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-4 hover:border-blue-500 transition-all duration-300">
                                    <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">(+2) CBSE</h3>
                                    <p className="text-blue-600 dark:text-blue-400 mb-2 font-mono text-xs flex items-center gap-1.5">
                                        <Calendar className="w-3 h-3" />
                                        Vivekanand Vidyapeeth School, Uttar Pradesh • 2021 - 2023
                                    </p>
                                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                                        Science stream with Mathematics and Computer Science.
                                    </p>
                                </div>
                            </div>

                            <div className="relative border-l-4 border-gray-300 dark:border-gray-600 pl-6">
                                <div className="absolute left-[-10px] top-0 w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                                <div className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-gray-800 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-4 hover:border-blue-500 transition-all duration-300">
                                    <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">Secondary Education Examination (SEE)</h3>
                                    <p className="text-blue-600 dark:text-blue-400 mb-2 font-mono text-xs flex items-center gap-1.5">
                                        <Calendar className="w-3 h-3" />
                                        British Olivia School, Punjab • 2021
                                    </p>
                                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                                        Completed secondary level education.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'experience' && (
                        <div className="space-y-3">
                            <div className="relative border-l-4 border-blue-500 pl-6">
                                <div className="absolute left-[-10px] top-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-gray-900"></div>
                                <div className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-gray-800 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-4 hover:border-blue-500 transition-all duration-300">
                                    <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">Summer Training</h3>
                                    <p className="text-blue-600 dark:text-blue-400 mb-2 font-mono text-xs flex items-center gap-1.5">
                                        <Calendar className="w-3 h-3" />
                                        Board Infinity • Jun/July-2024
                                    </p>
                                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                                        Completed foundational training in Python, covering programming basics and core concepts.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'skills' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {[
                                { title: 'Languages', skills: ['Python', 'Cpp', 'SQL', 'Java'] },
                                { title: 'Cloud Computing', skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'Cloud Networking'] },
                                { title: 'Frame Work', skills: ['HTML', 'CSS', 'ASP.NET'] },
                                { title: 'Tools & Platforms', skills: ['Docker', 'Git', 'GitHub', 'Linux'] },
                            ].map((section, i) => (
                                <div key={i} className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-gray-800 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-4 hover:border-blue-500 transition-all duration-300">
                                    <h3 className="text-base mb-3 font-bold text-gray-900 dark:text-white">{section.title}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {section.skills.map(skill => (
                                            <span key={skill} className={`px-3 py-1.5 text-sm font-medium rounded ${getTagColor(skill)}`}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'certifications' && (
                        <div className="space-y-3">
                            {[
                                {
                                    title: 'AWS Certified Cloud Practitioner',
                                    issuer: 'Amazon Web Services',
                                    date: '2026',
                                    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg'
                                },
                                { title: 'Internet of Things', issuer: 'NPTEL', date: 'Oct 2025', logo: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS147S95870078410928835' },
                                { title: 'Java - The Complete Course 2026', issuer: 'DevTown', date: 'Jan 2026', logo: 'https://media.licdn.com/dms/image/v2/C4E0BAQEBQ0ItUQd9GA/company-logo_200_200/company-logo_200_200/0/1662036891199/devtown_in_logo?e=2147483647&v=beta&t=Hf-n88vMkzoJomBFugU4iUTFhH9ZNGu0Z1pZdv7dWPY' },
                                { title: 'Fundamentals of Network Communication', issuer: 'Coursera', date: 'Sep 2024', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg' },
                                { title: 'Packet Switching Networks and Algorithms', issuer: 'Coursera', date: 'Oct 2024', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg' },
                                { title: 'Complete Python Bootcamp', issuer: 'Udemy', date: 'Feb 2024', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmNYdgtGqG4D9mGjqKiglVzSkGNjSQKhwArQ&s' },

                            ].map((cert, i) => (
                                <div key={i} className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-gray-800 border-2 border-blue-200 dark:border-blue-800 rounded-lg p-3 hover:border-blue-500 transition-all duration-300">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center justify-center p-2">
                                            <img
                                                src={cert.logo}
                                                alt={cert.issuer}
                                                className="w-full h-full object-contain"
                                                onError={(e) => {
                                                    const target = e.target as HTMLImageElement;
                                                    target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48"%3E%3Crect fill="%23e0e7ff" width="48" height="48"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%233b82f6" font-size="10" font-weight="bold"%3E' + encodeURIComponent(cert.issuer) + '%3C/text%3E%3C/svg%3E';
                                                }}
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-sm font-semibold mb-0.5 line-clamp-1 text-gray-900 dark:text-white">
                                                {cert.title}
                                            </h3>
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-xs text-gray-500 dark:text-gray-400">{cert.date}</span>
                                                <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">{cert.issuer}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
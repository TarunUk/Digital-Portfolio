import { Code, Cloud, Wrench, Users } from 'lucide-react';

const tagColors: Record<string, string> = {
    Python: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    Cpp: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    SQL: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    Java: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    JavaScript: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    "C#": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    "HTML/CSS": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
    Linux: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
    AWS: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    Azure: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
    Docker: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
    Kubernetes: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
    Jenkins: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    Git: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    GitHub: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
    Figma: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/30 dark:text-fuchsia-300",
    Render: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
    Teamwork: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    Adaptability: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    "Active Listening": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
    "Self Learning": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
};

const getTagColor = (tag: string) => tagColors[tag] || "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";

const skillLogos: Record<string, string> = {
    Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    Cpp: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    SQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    Java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    "HTML/CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "C#": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    AWS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    Azure: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
    Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    Jenkins: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg",
    Kubernetes: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    Figma: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    Linux: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
};

interface SkillCategory {
    title: string;
    icon: React.ReactNode;
    skills: string[];
    iconBg: string;
}

const skillCategories: SkillCategory[] = [
    {
        title: 'Programming Languages',
        icon: <Code className="w-6 h-6" />,
        skills: ['Python', 'Cpp', 'C#', 'SQL', 'Java', 'HTML/CSS'],
        iconBg: 'bg-blue-600',
    },
    {
        title: 'Cloud & DevOps',
        icon: <Cloud className="w-6 h-6" />,
        skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins'],
        iconBg: 'bg-orange-600',
    },
    {
        title: 'Tools & DevOps',
        icon: <Wrench className="w-6 h-6" />,
        skills: ['Git', 'GitHub', 'Docker', 'Linux'],
        iconBg: 'bg-teal-600',
    },
    {
        title: 'Soft Skills',
        icon: <Users className="w-6 h-6" />,
        skills: ['Teamwork', 'Adaptability', 'Active Listening', 'Self Learning'],
        iconBg: 'bg-rose-600',
    },
];

export function Skills() {
    return (
        <main className="flex-1 overflow-auto bg-white dark:bg-gray-900">
            <div className="max-w-[1100px] mx-auto px-7 py-10">
                <div className="mb-10">
                    <h1 className="text-4xl mb-3 text-gray-900 dark:text-white">Skills</h1>
                    <p className="text-gray-600 dark:text-gray-400 text-base">
                        Technical skills and tools I work with across various domains
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:border-black dark:hover:border-white transition-all duration-300 bg-gradient-to-br from-white to-gray-50/30 dark:from-gray-800 dark:to-gray-900"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className={`w-12 h-12 ${category.iconBg} rounded-xl flex items-center justify-center text-white shadow-md`}>
                                    {category.icon}
                                </div>
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{category.title}</h2>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, i) => (
                                    <div
                                        key={i}
                                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${getTagColor(skill)} transition-all duration-200 hover:scale-105 hover:shadow-md cursor-default`}
                                    >
                                        {skillLogos[skill] && (
                                            <img
                                                src={skillLogos[skill]}
                                                alt={skill}
                                                className="w-5 h-5 object-contain"
                                                onError={(e) => {
                                                    const target = e.target as HTMLImageElement;
                                                    target.style.display = 'none';
                                                }}
                                            />
                                        )}
                                        <span className="font-medium">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
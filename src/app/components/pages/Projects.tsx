import { ExternalLink, Github, Database, X } from "lucide-react";
import { useState, useEffect } from "react";
import { ImageWithFallback } from '@/app/components/Sigma/ImageWithFallback';

const tagColors: Record<string, string> = {
  Python: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  Cpp: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  SQL: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  Java: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  NumPy: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  Pandas: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  Matplotlib: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  "Scikit-learn": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  "Data Analysis": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  "Data Visualization": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  Excel: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  "Power BI": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  "Pivot Tables": "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  FastAPI: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  Django: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  SQLAlchemy: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  Alembic: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  Pydantic: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  PostgreSQL: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  SQLite: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
  Docker: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
  Git: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  GitHub: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
  "HTML/CSS": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
  "Web Design": "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  Figma: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/30 dark:text-fuchsia-300",
  Netlify: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
  "Google Gemini": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  Jenkins: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  "Node.js": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  "Docker Hub": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  "CI/CD": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "Docker Compose": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  "GitHub Actions": "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  "AWS EC2": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  "Nginx": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  "Express.js": "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  "MySQL": "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  Serverless: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "API Gateway": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
  "Amazon S3": "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  "AWS Lambda": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  HTML: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  Automation: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  "ASP.NET MVC": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "C#": "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/30 dark:text-fuchsia-300",
  "SQL Server": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  CSS: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  Bootstrap: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",

};

const getTagColor = (tag: string) =>
  tagColors[tag] || "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";

type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  dataset?: string;
  image: string;
  detailedDescription: string;
  features: string[];
};

const projects: Project[] = [
  {
    title: 'Serverless Personal Cloud Storage System',
    description: 'Cloud-based file storage application built using AWS serverless services, enabling secure file uploads and scalable cloud storage management.',
    detailedDescription: 'A cloud computing project demonstrating serverless architecture using AWS services. The application allows users to upload and manage files through a web interface while backend processing is handled by AWS Lambda and API Gateway, with files stored securely in Amazon S3. The project also integrates CI/CD automation and Docker containerization to showcase DevOps practices alongside cloud deployment.',
    features: [
      'Serverless backend architecture using AWS Lambda',
      'REST API integration with Amazon API Gateway',
      'Secure file storage and management with Amazon S3',
      'Frontend deployment using AWS Amplify',
      'CI/CD pipeline automation using GitHub Actions',
      'Docker containerization for consistent development environments'
    ],
    tags: ['AWS', 'Python', 'Serverless', 'API Gateway', 'Amazon S3', 'AWS Lambda', 'Docker', 'GitHub Actions'],
    github: 'https://github.com/TarunUk/Personal-Cloud-Storage',
    image: "/assets/projects/cloud-storage.jpeg"
  },
  {
    title: 'Automated Resume Generator',
    description: 'Command-line based application that generates professional HTML resumes by integrating Java for input handling and Python for automated resume creation.',
    detailedDescription: 'An automated resume generator that combines Java and Python to streamline resume creation. Users input their details through the command line, which are processed and used by a Python script to generate a clean, structured HTML resume that opens automatically in the browser. The system eliminates manual formatting and simplifies resume building.',
    features: [
      'Automated resume generation workflow',
      'Java and Python integration for processing',
      'Command-line based user input system',
      'Dynamic HTML resume creation',
      'Automatic opening of generated resume in browser',
      'Structured and clean resume layout'
    ],
    tags: ['Java', 'Python', 'HTML', 'Automation'],
    github: 'https://github.com/TarunUk/Resume-Builder',
    image: "/assets/projects/resume-builder.jpeg"
  },
  {
    title: 'Voter List Management System',
    description: 'Web-based application for managing voter information with role-based access, allowing users to submit requests and admins to review and manage voter data.',
    detailedDescription: 'A secure voter list management system built using ASP.NET MVC that enables users to view their voter details and submit change requests, while administrators can manage voter records and approve or reject requests through a dedicated dashboard. The system ensures efficient data handling with role-based access and validation.',
    features: [
      'User registration and authentication system',
      'Admin dashboard for managing voter records',
      'View and manage voter details',
      'Submit and track voter change requests',
      'Admin approval and rejection of requests',
      'Role-based access control (Admin/User)',
      'Secure validation and data handling'
    ],
    tags: ['ASP.NET MVC', 'C#', 'SQL Server', 'HTML', 'CSS', 'Bootstrap'],
    github: 'https://github.com/TarunUk/Voter-List',
    image: "/assets/projects/todo_app.png"
  },

  {
    title: 'Jenkins CI/CD Pipeline Automation',
    description: 'Automated CI/CD pipeline using Jenkins, GitHub, and Docker to build, containerize, and deploy a Node.js application.',
    detailedDescription: 'A DevOps project demonstrating end-to-end CI/CD automation for a Node.js application. Jenkins automates the pipeline by retrieving source code from GitHub, building a Docker image, pushing the image to Docker Hub, and deploying the updated container. The project also uses Jenkins Credentials Manager to securely manage GitHub and Docker Hub credentials.',
    features: [
      'Automated source code retrieval from GitHub',
      'Docker image creation through Jenkins pipeline',
      'Automated image publishing to Docker Hub',
      'Deployment of updated Docker containers',
      'Jenkins pipeline configuration using Jenkinsfile',
      'Secure credential management using Jenkins Credentials Manager'
    ],
    tags: ['Jenkins', 'Docker', 'Docker Hub', 'Node.js', 'GitHub', 'CI/CD', 'HTML/CSS'],
    github: 'https://github.com/TarunUk/Jenkins-Project',
    image: "/assets/projects/jenkins-pipeline.png"
  },
  {
    title: 'Docker Multi-Tier Application',
    description: 'Containerized multi-tier web application using Docker Compose, featuring an Nginx frontend, Node.js backend, and MySQL database with AWS EC2 deployment.',
    detailedDescription: 'A DevOps project demonstrating the containerization and deployment of a multi-tier web application. The application consists of a frontend built with HTML, CSS, and JavaScript served through Nginx, a Node.js and Express backend API, and a MySQL database. Docker Compose manages the services, networking, and port mapping, while GitHub Actions automates the CI workflow. The application is deployed on AWS EC2 and can be accessed through a public browser endpoint.',
    features: [
      'Frontend containerization using Nginx',
      'Node.js and Express backend API',
      'MySQL database running in a Docker container',
      'Multi-container orchestration using Docker Compose',
      'Container networking and port mapping',
      'GitHub Actions CI workflow automation',
      'Deployment on AWS EC2',
      'Public browser access to the application'
    ],
    tags: [
      'Docker',
      'Docker Compose',
      'Node.js',
      'Express.js',
      'MySQL',
      'Nginx',
      'GitHub Actions',
      'AWS EC2',
      'HTML/CSS'
    ],
    github: 'https://github.com/TarunUk/Docker-Multi-Tier-Application',
    image: "/assets/projects/docker-multi-tier.png"
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - modalPosition.x,
      y: e.clientY - modalPosition.y
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      setModalPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart]);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setModalPosition({ x: 0, y: 0 });
  };

  return (
    <main className="flex-1 overflow-auto bg-white dark:bg-gray-900">
      <div className="max-w-[1200px] mx-auto px-7 py-10">
        <div className="mb-10">
          <h1 className="text-4xl mb-3 text-gray-900 dark:text-white">Projects</h1>
          <p className="text-gray-600 dark:text-gray-400 text-base">
            A collection of cloud, automation, and web development projects built to solve real-world problems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, index) => (
            <div
              key={index}
              onClick={() => openModal(project)}
              className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:border-black dark:hover:border-white transition-all duration-300 cursor-pointer bg-white dark:bg-gray-800"
            >
              <h2 className="text-xl mb-2.5 text-gray-900 dark:text-white">{project.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-3.5 text-sm">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag, i) => (
                  <span key={i} className={`px-2.5 py-1 text-xs rounded-full ${getTagColor(tag)}`}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-2.5">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 px-3.5 py-2 bg-black dark:bg-white dark:text-black text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-all text-sm">
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 px-3.5 py-2 bg-[#47c584] text-white rounded-lg hover:bg-black transition-all text-sm">
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </a>
                )}
                {project.dataset && (
                  <a href={project.dataset} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1.5 px-3.5 py-2 bg-teal-600 text-white rounded-lg hover:bg-emerald-500 transition-all text-sm">
                    <Database className="w-4 h-4" />
                    Dataset
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 backdrop-blur-[5px] flex items-center justify-center p-4 z-50" onClick={() => setSelectedProject(null)}>
          <div
            className="bg-white dark:bg-gray-800 rounded-2xl max-w-3xl w-full relative shadow-2xl border border-gray-200 dark:border-gray-700"
            style={{ transform: `translate(${modalPosition.x}px, ${modalPosition.y}px)`, cursor: isDragging ? 'grabbing' : 'grab' }}
            onClick={(e) => e.stopPropagation()}
            onMouseDown={handleMouseDown}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 left-4 w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-all z-10 shadow-md flex items-center justify-center"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <X className="w-2 h-2 text-white" strokeWidth={3} />
            </button>

            <div className="flex">
              <div className="w-2/5 flex-shrink-0">
                <ImageWithFallback
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover rounded-l-2xl"
                />
              </div>

              <div className="w-3/5 p-6 flex flex-col">
                <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{selectedProject.title}</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {selectedProject.detailedDescription}
                </p>

                <div className="mb-4">
                  <h3 className="text-base font-semibold mb-2 text-gray-900 dark:text-white">Key Features</h3>
                  <ul className="space-y-1">
                    {selectedProject.features.slice(0, 4).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-[#47c584] mt-0.5">•</span>
                        <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h3 className="text-base font-semibold mb-2 text-gray-900 dark:text-white">Technologies</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag, i) => (
                      <span key={i} className={`px-2 py-0.5 text-xs rounded-full ${getTagColor(tag)}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 mt-auto pt-3">
                  {selectedProject.github && (
                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-black dark:bg-white dark:text-black text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-all text-sm">
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}
                  {selectedProject.demo && (
                    <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-[#47c584] text-white rounded-lg hover:bg-black transition-all text-sm">
                      <ExternalLink className="w-4 h-4" />
                      Live
                    </a>
                  )}
                  {selectedProject.dataset && (
                    <a href={selectedProject.dataset} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-teal-600 text-white rounded-lg hover:bg-emerald-500 transition-all text-sm">
                      <Database className="w-4 h-4" />
                      Dataset
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
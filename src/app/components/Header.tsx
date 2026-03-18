import { Github, Linkedin, Mail, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
}

const menuItems = [
  { name: 'Home', id: 'home' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Certifications', id: 'certifications' },
  { name: 'Resume', id: 'resume' },
  { name: 'Contact', id: 'contact' },
];

export function Header({ currentPage, onNavigate, darkMode, setDarkMode }: HeaderProps) {
  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="max-w-[1400px] mx-auto px-6 py-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/profile/tarun.jpeg"
                alt="Developer"
                className="w-8 h-8 rounded-full object-cover border-2 border-black dark:border-white"
              />
              <div>
                <h1 className="text-sm font-semibold text-gray-900 dark:text-white">Tarun Rajput</h1>
                <p className="text-gray-500 dark:text-gray-400 text-xs">Cloud Computing</p>
              </div>
            </div>
            <nav className="flex gap-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`text-xs transition-all ${
                    currentPage === item.id
                      ? 'text-black dark:text-white underline decoration-[#FF6B6B] decoration-2 underline-offset-4'
                      : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:underline hover:decoration-[#FF6B6B] hover:decoration-2 hover:underline-offset-4'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://github.com/TarunUk" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full border border-gray-300 dark:border-gray-600 dark:text-white hover:border-black dark:hover:border-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-300 flex items-center justify-center">
              <Github className="w-3.5 h-3.5" />
            </a>
            <a href="https://www.linkedin.com/in/tarunrajput123/" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full border border-gray-300 dark:border-gray-600 dark:text-white hover:border-black dark:hover:border-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-300 flex items-center justify-center">
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a href="mailto:tarunrajput.8606@gmail.com" className="w-7 h-7 rounded-full border border-[#FF6B6B] text-[#FF6B6B] hover:bg-[#FF6B6B] hover:text-white transition-all duration-300 flex items-center justify-center">
              <Mail className="w-3.5 h-3.5" />
            </a>
            <button onClick={() => setDarkMode(!darkMode)} className="w-7 h-7 rounded-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:border-black dark:hover:border-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-300 flex items-center justify-center">
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
import { useState } from 'react';
import { Header } from './components/Header';
import { Terminal } from './components/pages/Terminal';
import { Home } from './components/pages/Home';
import { Skills } from './components/pages/Skills';
import { Projects } from './components/pages/Projects';
import { Certifications } from './components/pages/Certifications';
import { Resume } from './components/pages/Resume';
import { Contact } from './components/pages/Contact';
import { FooterApis } from './components/FooterApis';

type Page = 'home' | 'skills' | 'projects' | 'certifications' | 'achievements' | 'resume' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [showTerminal, setShowTerminal] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // 👈 ADD THIS

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={(page) => setCurrentPage(page as Page)} />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects />;
      case 'certifications':
        return <Certifications />;
      case 'resume':
        return <Resume />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={(page) => setCurrentPage(page as Page)} />;
    }
  };

  return (
    // 👇 CHANGE THIS LINE ONLY - add `dark` class and dark bg
    <div className={`h-screen flex flex-col overflow-hidden ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header with Navigation */}
      {/* 👇 ADD darkMode and setDarkMode props */}
      <Header
        currentPage={currentPage}
        onNavigate={(page) => setCurrentPage(page as Page)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content - Pages */}
      {renderPage()}

      {/* Footer with Terminal button */}
      <FooterApis onOpenTerminal={() => setShowTerminal(true)} />

      {/* Terminal Modal */}
      {showTerminal && <Terminal onClose={() => setShowTerminal(false)} />}
    </div>
  );
}
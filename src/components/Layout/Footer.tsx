import React from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();
  const links = [
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-3 text-white font-semibold tracking-tighter hover:opacity-95 transition-opacity"
            aria-label="Go to home"
          >
            <img
              src="/syntax9.png"
              alt="Syntax9 logo"
              className="h-20 sm:h-24 lg:h-28 w-auto max-w-[220px]" // Bigger + responsive
            />
          </button>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {links.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="inline-flex items-center text-sm sm:text-base text-gray-300 hover:text-white transition-colors px-3 py-2.5 rounded-md"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Footer text */}
        <div className="mt-6 text-center md:text-left text-sm text-gray-500">
          © {year} SYNTAX9. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

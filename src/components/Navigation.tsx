import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';
import type { MenuItem } from '../types';

const menuItems: MenuItem[] = [
  { name: 'Asosiy', path: '/' },
  { name: 'Blog', path: '/blog' },
  { name: 'Yutuqlar', path: '/achievements' },
  { name: 'Ustozlar', path: '/teachers' },
  { name: 'Sinf xonalar', path: '/classrooms' },
  { name: 'Joylashuv', path: '/location' }
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate(); 

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <span className="font-bold text-xl text-gray-800">27-maktab</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-blue-600`}
              >
                {item.name}
              </button>
            ))}
            <a
              href="https://adolat-qutisi.vercel.app/"
              className="px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-blue-600"
              target="_blank"
              rel="noopener noreferrer"
            >
              Bog`lanish
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 text-base font-medium transition-colors duration-200 hover:text-blue-600 hover:bg-blue-50"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

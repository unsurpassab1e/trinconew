import { type FC, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Check if we're on a page that needs an opaque header
  const needsOpaqueHeader = ['/booking', '/services', '/contact'].includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || needsOpaqueHeader ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
      style={{ top: '48px' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Brand Name */}
          <Link 
            to="/" 
            className="flex items-center space-x-3"
          >
            <div className="flex items-center space-x-3">
              <img 
                src="/Trinco_Gold-removebg-preview (1).png" 
                alt="Trinco Auto Repair Logo" 
                className="h-8 w-8 object-contain"
              />
              <span className={`font-bold text-xl ${
                isScrolled || needsOpaqueHeader ? 'text-gray-900' : 'text-white'
              }`}>
                Trinco Auto Repair
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {['/', '/services', '/membership', '/booking', '/contact'].map((path) => {
              const label = path === '/' ? 'Home' : 
                           path === '/membership' ? 'Plans' :
                           path.slice(1).charAt(0).toUpperCase() + path.slice(2);
              return (
                <Link
                  key={path}
                  to={path}
                  className={`
                    ${location.pathname === path ? 'text-blue-600' : 
                      isScrolled || needsOpaqueHeader ? 'text-gray-900' : 'text-white'
                    }
                    hover:text-blue-600 transition-colors font-medium text-base
                  `}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className={`h-6 w-6 ${
                isScrolled || needsOpaqueHeader ? 'text-gray-900' : 'text-white'
              }`} />
            ) : (
              <Menu className={`h-6 w-6 ${
                isScrolled || needsOpaqueHeader ? 'text-gray-900' : 'text-white'
              }`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`
            md:hidden 
            fixed left-0 right-0 
            bg-white shadow-lg 
            transition-all duration-300 ease-in-out
            ${isOpen ? 'top-[80px] opacity-100' : '-top-full opacity-0'}
          `}
        >
          <div className="px-4 py-3 space-y-1">
            {['/', '/services', '/membership', '/booking', '/contact'].map((path) => {
              const label = path === '/' ? 'Home' : 
                           path === '/membership' ? 'Plans' :
                           path.slice(1).charAt(0).toUpperCase() + path.slice(2);
              return (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setIsOpen(false)}
                  className={`
                    block py-2.5 px-4 rounded-lg text-base
                    ${location.pathname === path ? 'bg-blue-50 text-blue-600' : 'text-gray-900 hover:bg-gray-50'}
                    transition-colors
                  `}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
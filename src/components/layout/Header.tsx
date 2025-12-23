import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import Logo from '../ui/Logo';
import { useBanner } from '../../hooks/useBanner';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { banner } = useBanner();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const headerClass = isScrolled
    ? 'bg-white shadow-md py-2'
    : 'bg-transparent py-4';

  const textColorClass = (isActive: boolean) => {
    if (isActive) return 'text-red-700';
    return isScrolled ? 'text-gray-800 hover:text-red-700' : 'text-white hover:text-red-200';
  };

  const logoVariant = isScrolled ? 'dark' : 'light';

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
        }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <NavLink to="/" className="z-10">
          <Logo variant={logoVariant} />
        </NavLink>

        {banner.isVisible && banner.message && (
          <div className={`hidden lg:block px-4 py-1 rounded-full text-sm font-medium max-w-md ${banner.type === 'error' ? 'bg-red-600 text-white' :
            banner.type === 'warning' ? 'bg-yellow-500 text-white' :
              'bg-blue-600 text-white'
            }`}>
            {banner.message}
          </div>
        )}

        <nav className="hidden md:flex items-center space-x-8">
          <NavLink
            to="/"
            className={({ isActive }) => `font-medium transition-colors ${textColorClass(isActive)}`}
          >
            Accueil
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) => `font-medium transition-colors ${textColorClass(isActive)}`}
          >
            Menu
          </NavLink>
          <NavLink
            to="/a-propos"
            className={({ isActive }) => `font-medium transition-colors ${textColorClass(isActive)}`}
          >
            À Propos
          </NavLink>
          <a
            href="tel:0442098330"
            className={`flex items-center font-semibold ml-4 px-5 py-2 rounded-full transition-all ${isScrolled
              ? 'bg-red-700 text-white hover:bg-red-800'
              : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20'
              }`}
          >
            <Phone size={16} className="mr-2" />
            04 42 09 83 30
          </a>
        </nav>

        <button
          onClick={toggleMenu}
          className="md:hidden z-10 p-2"
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {isMenuOpen ? (
            <X size={24} className={isScrolled ? 'text-gray-800' : 'text-white'} />
          ) : (
            <Menu size={24} className={isScrolled ? 'text-gray-800' : 'text-white'} />
          )}
        </button>
      </div>

      <div
        className={`fixed inset-0 bg-red-800 flex flex-col justify-center items-center transition-transform duration-300 ease-in-out ${isMenuOpen ? 'transform translate-x-0' : 'transform translate-x-full'
          }`}
      >
        <nav className="flex flex-col items-center space-y-8">
          <NavLink
            to="/"
            onClick={closeMenu}
            className={({ isActive }) =>
              `text-2xl font-medium transition-colors ${isActive ? 'text-white font-bold' : 'text-white/80 hover:text-white'}`
            }
          >
            Accueil
          </NavLink>
          <NavLink
            to="/menu"
            onClick={closeMenu}
            className={({ isActive }) =>
              `text-2xl font-medium transition-colors ${isActive ? 'text-white font-bold' : 'text-white/80 hover:text-white'}`
            }
          >
            Menu
          </NavLink>
          <NavLink
            to="/a-propos"
            onClick={closeMenu}
            className={({ isActive }) =>
              `text-2xl font-medium transition-colors ${isActive ? 'text-white font-bold' : 'text-white/80 hover:text-white'}`
            }
          >
            À Propos
          </NavLink>
          <a
            href="tel:0442098330"
            className="flex items-center text-xl font-medium text-white mt-6"
          >
            <Phone size={20} className="mr-2" />
            04 42 09 83 30
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header
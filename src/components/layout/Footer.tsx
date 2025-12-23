import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MapPin, Phone, Clock, Facebook, Instagram, Lock } from 'lucide-react';
import Logo from '../ui/Logo';
import LoginModal from '../admin/LoginModal';
import { useAuth } from '../../context/AuthContext';
import { useHours } from '../../hooks/useHours';
import { groupHoursShort } from '../../lib/hours';

const Footer = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { user, logout } = useAuth();
  const { hours } = useHours();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col">
            <Logo variant="light" className="mb-4" />
            <p className="text-gray-400 mt-4">
              Une authentique pizzeria italienne à Vitrolles, proposant des pizzas traditionnelles cuites au feu de bois et une sélection de plats italiens de qualité.
            </p>
          </div>

          <div className="flex flex-col">
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin size={20} className="mr-2 flex-shrink-0 mt-1" />
                <p>2 Allée de la Corvette, 13127 Vitrolles</p>
              </div>
              <div className="flex items-center">
                <Phone size={20} className="mr-2 flex-shrink-0" />
                <a href="tel:0442098330" className="hover:text-red-400 transition-colors">
                  04 42 09 83 30
                </a>
              </div>
              <div className="flex items-start">
                <Clock size={20} className="mr-2 flex-shrink-0 mt-1" />
                <div>
                  {groupHoursShort(hours).map((group, index) => (
                    <p key={index}>
                      {group.startDay === group.endDay ? group.startDay : `${group.startDay}-${group.endDay}`}: {group.isOpen ? group.time : 'Fermé'}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <h3 className="text-xl font-semibold mb-4">Suivez-nous</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=100057529325975"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 p-2 rounded-full hover:bg-blue-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/lastoria13127/?hl=fr"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-purple-600 p-2 rounded-full hover:bg-purple-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
            <div className="mt-6">
              <h4 className="font-medium mb-2">Moyens de paiement acceptés:</h4>
              <p className="text-gray-400">CB · Carte Ticket Restaurant · Espèces</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Pizzeria La Storia. Tous droits réservés.</p>
          <div className="mt-4 md:mt-0">
            {user ? (
              <div className="flex items-center gap-4">
                <NavLink to="/admin" className="text-sm hover:text-white transition-colors">
                  Dashboard
                </NavLink>
                <button
                  onClick={() => logout()}
                  className="text-sm hover:text-white transition-colors"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="text-gray-800 hover:text-gray-700 transition-colors p-1"
                aria-label="Admin"
              >
                <Lock size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </footer>
  );
};

export default Footer;
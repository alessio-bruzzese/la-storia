import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import Button from '../components/ui/Button';
import { useHours } from '../hooks/useHours';
import { groupHours } from '../lib/hours';

function About() {
  const { hours } = useHours();

  return (
    <div
      className="min-h-screen pt-24 pb-20"
      style={{
        backgroundImage: 'url(https://i.imgur.com/hXCnKR1_d.webp?maxwidth=1520&fidelity=grand)',
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
          <SectionTitle
            title="Notre Histoire"
            center
          />

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                La Storia est le fruit de la passion de la famille Botella pour la cuisine italienne authentique. Depuis plusieurs générations, cet amour de l’Italie se transmet avec ferveur, à travers des recettes napolitaines traditionnelles soigneusement préservées et retravaillées avec le temps, sans jamais en altérer l’esprit.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Chez La Storia, nous privilégions les ingrédients de qualité, les produits frais et locaux, ainsi qu’un savoir-faire artisanal 100% italien.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Les pizzas sont cuites au feu de bois, comme le veut la tradition napolitaine, ce qui leur confère une pâte légère, moelleuse et légèrement croustillante, ainsi qu’un goût fumé inimitable. Chaque bouchée est un voyage en Campanie, une invitation à découvrir l’authenticité et la chaleur de la vraie cuisine italienne.
              </p>
            </div>

            <div className="rounded-lg overflow-hidden shadow-xl">
              <img
                src="https://i.imgur.com/hXCnKR1_d.webp?maxwidth=1520&fidelity=grand"
                alt="Restaurant interior"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mt-16">
            <div className="bg-white shadow-md rounded-lg overflow-hidden">
              <div className="relative h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2890.3757532732344!2d5.2411!3d43.4567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12c9eae1e95d9db3%3A0xc0b1dd34fe19fbe3!2s2%20All.%20de%20la%20Corvette%2C%2013127%20Vitrolles!5e0!3m2!1sfr!2sfr!4v1634567890123!5m2!1sfr!2sfr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Carte pour trouver Pizzeria La Storia"
                ></iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4">Informations pratiques</h3>
                <ul className="space-y-4">
                  <li className="flex">
                    <MapPin size={20} className="mr-3 text-red-700 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Adresse</p>
                      <p className="text-gray-600">2 Allée de la Corvette, 13127 Vitrolles</p>
                    </div>
                  </li>
                  <li className="flex">
                    <Phone size={20} className="mr-3 text-red-700 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Téléphone</p>
                      <p className="text-gray-600">
                        <a href="tel:0442098330" className="hover:text-red-700 transition-colors">
                          04 42 09 83 30
                        </a>
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <Mail size={20} className="mr-3 text-red-700 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">
                        <a href="mailto:contact@pizzeria-lastoria.fr" className="hover:text-red-700 transition-colors">
                          maisonbotella@gmail.com
                        </a>
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <Clock size={20} className="mr-3 text-red-700 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Horaires d'ouverture</p>
                      <div className="text-gray-600 space-y-1 mt-1">
                        {hours ? (
                          <>
                            {groupHours(hours).map((group, index) => (
                              <p key={index}>
                                {group.startDay === group.endDay ? group.startDay : `${group.startDay} - ${group.endDay}`}: {group.isOpen ? group.time : 'Fermé'}
                              </p>
                            ))}
                          </>
                        ) : (
                          <p>Chargement des horaires...</p>
                        )}
                      </div>
                    </div>
                  </li>
                </ul>
                <div className="mt-6">
                  <Button href="tel:0442098330" variant="primary">
                    Appeler maintenant
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white shadow-md rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Nos Services</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-700 rounded-full mr-2"></span>
                    Terrasse extérieure
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-700 rounded-full mr-2"></span>
                    Options végétariennes
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-700 rounded-full mr-2"></span>
                    Parking gratuit
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-700 rounded-full mr-2"></span>
                    Wifi gratuit
                  </li>
                </ul>
              </div>

              <div className="bg-white shadow-md rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Moyens de Paiement</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-700 rounded-full mr-2"></span>
                    Carte Bancaire
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-700 rounded-full mr-2"></span>
                    Carte Ticket Restaurant
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-700 rounded-full mr-2"></span>
                    Espèces
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-red-800 mb-4">Prix Moyen</h3>
                <p className="text-gray-700">10 - 20 € par personne</p>
                <p className="text-sm text-gray-600 mt-2">Prix vérifié par 29 clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
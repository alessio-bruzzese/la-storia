import { MapPin, Phone, Clock, Mail, ChevronRight } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import Button from '../components/ui/Button';
import { useState } from 'react';
import { useHours } from '../hooks/useHours';
import { groupHours } from '../lib/hours';

const Contact = () => {
  const { hours } = useHours();
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would normally handle the form submission
    // For this demo, we'll just show a success message
    setFormStatus('success');
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Nous contacter"
          subtitle="Nous sommes ravis de vous accueillir ou de répondre à vos questions."
          center
          className="mt-8"
        />

        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          {/* Contact Information */}
          <div className="lg:w-1/2">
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
                <h3 className="text-xl font-semibold mb-4">Informations de contact</h3>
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
                          contact@pizzeria-lastoria.fr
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
                  <Button href="https://pizzeria-lastoria.fr" variant="primary">
                    Réserver en ligne
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-1/2">
            <div className="bg-white shadow-md rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Envoyez-nous un message</h3>

              {formStatus === 'success' ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
                  <p className="font-medium">Message envoyé avec succès !</p>
                  <p className="mt-1">Nous vous répondrons dans les plus brefs délais.</p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-4 text-green-700 flex items-center hover:underline"
                  >
                    Envoyer un autre message
                    <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Nom
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                      Sujet
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                    >
                      <option value="reservation">Réservation</option>
                      <option value="question">Question</option>
                      <option value="feedback">Retour d'expérience</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                    ></textarea>
                  </div>
                  <div className="flex items-start">
                    <input
                      id="privacy"
                      name="privacy"
                      type="checkbox"
                      required
                      className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded mt-1"
                    />
                    <label htmlFor="privacy" className="ml-2 block text-sm text-gray-600">
                      J'accepte que mes données soient utilisées pour me recontacter.
                    </label>
                  </div>
                  <div>
                    <Button type="submit" variant="primary">
                      Envoyer le message
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
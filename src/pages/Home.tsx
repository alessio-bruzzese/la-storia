import { useState, useEffect } from 'react';
import { ArrowRight, Star, Clock, MapPin, Utensils } from 'lucide-react';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';
import FoodCard from '../components/ui/FoodCard';
import { useMenu } from '../hooks/useMenu';

const testimonials = [
  {
    id: 1,
    name: 'Christophe B.',
    text: 'Les pizzas sont très bonnes, on sent qu\'il s\'agit de produits de qualité, la pâte est très bonne avec des bordures comme on les aimes et de plus cuit au feu de bois. Le personnel est sympathique. Je recommande cette pizzeria 👍',
    rating: 5,
  },
  {
    id: 2,
    name: 'Martine C.',
    text: 'Pizzas super bonnes et accueil hyper chaleureux ! Que demander de plus !! Pizzaiolo aux petits soins avec ses clients et pizzas très bien garnies ! On peut manger dedans ET dehors,top ! Et 7 jours sur 7 de surcroît !! 👍 Bonne continuation !! 😉',
    rating: 5,
  },
  {
    id: 3,
    name: 'Eric L.',
    text: 'Pizza de qualité avec une pâte à la fois épaisse et moelleuse. Riche en garniture et équipe au top !',
    rating: 5,
  }
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { menuItems } = useMenu();

  // Filter popular items from dynamic menu or fallback to static if needed
  // Since we don't have isPopular in the initial seed for all items, we might need to rely on the property
  const popularItems = menuItems.filter(item => item.isPopular).slice(0, 3);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.imgur.com/TlPp0Fy.jpeg"
            alt="Pizzeria La Storia"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>
        <div className="relative z-10 h-full container mx-auto px-4 flex flex-col justify-center items-start text-white">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 text-white">
              Bienvenue à<br /> Pizzeria La Storia
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Une authentique expérience napolitaine à Vitrolles
            </p>
            <div className="flex flex-wrap gap-4">
              <Button to="/menu" size="lg">
                Découvrir notre menu
              </Button>
              <Button to="/contact" variant="outline" size="lg" className="!text-white !border-white hover:!bg-white/10">
                Nous trouver
              </Button>
            </div>

            <div className="flex flex-wrap mt-12 gap-6">
              <div className="flex items-center">
                <Clock size={20} className="mr-2" />
                <span>Ouvert jusqu'à 22h00</span>
              </div>
              <div className="flex items-center">
                <MapPin size={20} className="mr-2" />
                <span>Vitrolles, France</span>
              </div>
              <div className="flex items-center">
                <Utensils size={20} className="mr-2" />
                <span>Terrasse disponible</span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-0 right-0 flex justify-center">
          <div className="animate-bounce">
            <ArrowRight size={24} className="rotate-90 text-white" />
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <SectionTitle
                title="Notre Histoire"
                subtitle="La Storia est le fruit de la passion de la famille Botella pour la cuisine italienne authentique. Nos recettes traditionnelles napolitaines sont transmises de génération en génération."
              />
              <p className="text-gray-600 mb-6">
                Chez La Storia, nous privilégions les ingrédients de qualité et les produits locaux. Nos pizzas sont cuites au feu de bois, selon la tradition napolitaine, donnant à chaque bouchée une saveur exceptionnelle.
              </p>
              <Button to="/a-propos">
                En savoir plus
              </Button>
            </div>
            <div className="lg:w-1/2 relative">
              <img
                src="https://i.imgur.com/yaWRZMB.jpeg"
                alt="Restaurant interior"
                className="w-80 rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-red-700 text-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center">
                  <div className="flex mr-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={16} fill="currentColor" className="text-yellow-400" />
                    ))}
                  </div>
                  <span className="font-bold">4.5/5</span>
                </div>
                <p className="text-sm mt-1">201 avis clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Dishes Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Nos Spécialités"
            center
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularItems.map((item) => (
              <FoodCard key={item.name} item={item} showImage={true} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button to="/menu">
              Voir tout le menu
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Ce que disent nos clients"
            center
          />

          <div className="relative overflow-hidden max-w-4xl mx-auto">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="min-w-full px-4">
                  <div className="bg-gray-50 rounded-xl p-8 shadow-sm">
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className={i < testimonial.rating ? "text-yellow-500" : "text-gray-300"}
                          fill={i < testimonial.rating ? "currentColor" : "none"}
                        />
                      ))}
                    </div>
                    <p className="text-gray-600 italic mb-6">"{testimonial.text}"</p>
                    <p className="font-medium text-gray-900">{testimonial.name}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Voir témoignage ${index + 1}`}
                  className={`w-3 h-3 rounded-full transition-colors ${currentSlide === index ? 'bg-red-700' : 'bg-gray-300'
                    }`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Envie d'une délicieuse pizza italienne ?</h2>
            <p className="text-xl mb-8">
              Réservez votre table ou commandez à emporter dès maintenant !
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="tel:0442098330" variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10">
                Appeler maintenant
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
import { useState, useEffect } from 'react';
import SectionTitle from '../components/ui/SectionTitle';
import FoodCard from '../components/ui/FoodCard';
import { useMenu } from '../hooks/useMenu';
import { useCategories } from '../hooks/useCategories';
import { Loader2 } from 'lucide-react';



const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Classiques');
  const { menuItems, loading } = useMenu();
  const { categories, loading: categoriesLoading } = useCategories();

  useEffect(() => {
    if (categories.length > 0 && !categories.find(c => c.id === activeCategory)) {
      setActiveCategory(categories[0].id);
    }
  }, [categories, activeCategory]);

  const getCategoryItems = (categoryId: string) => {
    return menuItems.filter(item => item.category === categoryId);
  };

  if (loading || categoriesLoading) {
    return (
      <div className="min-h-screen pt-24 flex justify-center items-center">
        <Loader2 className="animate-spin text-red-600" size={48} />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen pt-24 pb-20"
      style={{
        backgroundImage: 'url(https://i.imgur.com/l9rhngQ_d.webp?maxwidth=760&fidelity=grand)',
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
          <SectionTitle
            title="Notre Menu"
            center
            className="mt-8"
          />

          <div className="flex flex-wrap justify-center mb-12 mt-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 mx-2 my-2 rounded-full transition-all ${activeCategory === category.id
                  ? 'bg-red-700 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getCategoryItems(activeCategory).map((item, index) => (
              <FoodCard key={`${activeCategory}-${index}`} item={item} showImage={false} />
            ))}
          </div>

          <div className="mt-16 max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-4">Informations importantes</h3>
              <div className="flex flex-col space-y-4 text-gray-700">
                <p>🍽️ <span className="font-medium">Prix moyen par personne</span> : 10-20 €</p>
                <p>🥗 <span className="font-medium">Régimes spéciaux</span> : Options végétariennes disponibles</p>
                <p>💳 <span className="font-medium">Moyens de paiement acceptés</span> : Carte Bleue · Carte Ticket Restaurant · Espèces</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
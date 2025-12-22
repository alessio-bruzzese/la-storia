interface FoodItem {
  name: string;
  ingredients: string;
  price: string;
  isVegetarian?: boolean;
  isPopular?: boolean;
  imageUrl?: string;
}

interface FoodCardProps {
  item: FoodItem;
  showImage?: boolean;
}

const FoodCard = ({ item, showImage = false }: FoodCardProps) => {
  const { name, ingredients, price, isVegetarian, isPopular, imageUrl } = item;
  
  return (
    <div className="flex flex-col bg-white rounded-lg overflow-hidden shadow-md transition-shadow hover:shadow-lg">
      {showImage && imageUrl && (
        <div className="h-48 overflow-hidden">
          <img 
            src={imageUrl} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" 
          />
        </div>
      )}
      
      <div className="p-4 flex-grow">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold">{name}</h3>
            {(isVegetarian || isPopular) && (
              <div className="flex mt-1 space-x-2">
                {isVegetarian && (
                  <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    Végétarien
                  </span>
                )}
                {isPopular && (
                  <span className="inline-block bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full">
                    Populaire
                  </span>
                )}
              </div>
            )}
          </div>
          <span className="font-bold text-red-700">{price} €</span>
        </div>
        
        <p className="mt-2 text-gray-600 text-sm">{ingredients}</p>
      </div>
    </div>
  );
};

export default FoodCard;
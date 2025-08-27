import React from 'react';
import { Product, Category } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: 'all' as Category, name: 'Tous les produits', count: products.length },
    { id: 'clothing' as Category, name: 'Vêtements', count: products.filter(p => p.category === 'clothing').length },
    { id: 'accessories' as Category, name: 'Accessoires', count: products.filter(p => p.category === 'accessories').length },
    { id: 'electronics' as Category, name: 'Électroménager', count: products.filter(p => p.category === 'electronics').length }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Notre Sélection Premium
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Découvrez notre gamme complète de produits soigneusement sélectionnés pour leur qualité exceptionnelle
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name} ({category.count})
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">
            Aucun produit trouvé pour cette recherche
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
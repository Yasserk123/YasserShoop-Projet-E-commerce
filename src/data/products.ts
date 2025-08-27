import { Product } from '../types';

export const products: Product[] = [
  // Vêtements
  {
    id: 1,
    name: "T-shirt Premium Coton Bio",
    price: 29.99,
    image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "clothing",
    description: "T-shirt confortable en coton bio, coupe moderne et élégante",
    stock: 25,
    rating: 4.8
  },
  {
    id: 2,
    name: "Jean Slim Fit Stretch",
    price: 79.99,
    image: "https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "clothing",
    description: "Jean moderne avec technologie stretch pour un confort optimal",
    stock: 18,
    rating: 4.6
  },
  {
    id: 3,
    name: "Veste Élégante Femme",
    price: 129.99,
    image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "clothing",
    description: "Veste élégante parfaite pour le bureau ou les occasions spéciales",
    stock: 12,
    rating: 4.9
  },
  {
    id: 4,
    name: "Robe d'Été Fleurie",
    price: 59.99,
    image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "clothing",
    description: "Robe légère et confortable pour les beaux jours",
    stock: 20,
    rating: 4.7
  },

  // Accessoires
  {
    id: 5,
    name: "Montre Connectée Sport",
    price: 199.99,
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "accessories",
    description: "Montre connectée avec suivi fitness et notifications intelligentes",
    stock: 30,
    rating: 4.5
  },
  {
    id: 6,
    name: "Sac à Main Cuir Premium",
    price: 149.99,
    image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "accessories",
    description: "Sac à main en cuir véritable, design intemporel et élégant",
    stock: 15,
    rating: 4.8
  },
  {
    id: 7,
    name: "Lunettes de Soleil Polarisées",
    price: 89.99,
    image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "accessories",
    description: "Protection UV100% avec verres polarisés pour une vision optimale",
    stock: 35,
    rating: 4.6
  },
  {
    id: 8,
    name: "Écharpe Cachemire Luxe",
    price: 79.99,
    image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "accessories",
    description: "Écharpe en cachemire doux et chaud, parfaite pour l'hiver",
    stock: 22,
    rating: 4.9
  },

  // Électroménager
  {
    id: 9,
    name: "Robot Aspirateur Intelligent",
    price: 299.99,
    image: "https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "electronics",
    description: "Robot aspirateur avec navigation intelligente et contrôle via app",
    stock: 8,
    rating: 4.7
  },
  {
    id: 10,
    name: "Machine à Café Expresso",
    price: 449.99,
    image: "https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "electronics",
    description: "Machine à expresso professionnelle pour un café parfait à la maison",
    stock: 6,
    rating: 4.8
  },
  {
    id: 11,
    name: "Blender Haute Performance",
    price: 179.99,
    image: "https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "electronics",
    description: "Blender puissant pour smoothies, soupes et préparations culinaires",
    stock: 14,
    rating: 4.5
  },
  {
    id: 12,
    name: "Purificateur d'Air Smart",
    price: 229.99,
    image: "https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=400",
    category: "electronics",
    description: "Purificateur d'air intelligent avec filtres HEPA et contrôle app",
    stock: 11,
    rating: 4.6
  }
];
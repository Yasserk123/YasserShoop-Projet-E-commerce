import React from 'react';
import { ArrowRight, ShoppingBag, Truck, Shield } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Découvrez
                <span className="block text-orange-400">YasserShoop</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                La plateforme e-commerce qui révolutionne votre expérience d'achat en ligne. 
                Découvrez notre sélection premium de produits avec un service client exceptionnel.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onShopNow}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-105"
              >
                <ShoppingBag className="h-5 w-5" />
                <span>Commencer mes achats</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold transition-all duration-300">
                En savoir plus
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-500 p-2 rounded-lg">
                  <Truck className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">Livraison rapide</div>
                  <div className="text-sm text-blue-100">24-48h partout</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-orange-500 p-2 rounded-lg">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">Paiement sécurisé</div>
                  <div className="text-sm text-blue-100">100% protégé</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-orange-500 p-2 rounded-lg">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">Retour gratuit</div>
                  <div className="text-sm text-blue-100">30 jours</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Shopping Experience"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-orange-400 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -top-4 -left-4 w-48 h-48 bg-purple-400 rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
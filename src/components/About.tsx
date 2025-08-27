import React from 'react';
import { Award, Users, Globe, Heart, Truck, Shield, Headphones, Clock } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: Award,
      title: "Qualité Premium",
      description: "Produits soigneusement sélectionnés pour leur excellence et leur durabilité"
    },
    {
      icon: Truck,
      title: "Livraison Rapide",
      description: "Livraison en 24-48h partout en France avec suivi en temps réel"
    },
    {
      icon: Shield,
      title: "Paiement Sécurisé",
      description: "Transactions 100% sécurisées avec protection bancaire avancée"
    },
    {
      icon: Headphones,
      title: "Support Client",
      description: "Équipe disponible 7j/7 pour répondre à toutes vos questions"
    }
  ];

  const stats = [
    { number: "10K+", label: "Clients satisfaits" },
    { number: "500+", label: "Produits en stock" },
    { number: "98%", label: "Taux de satisfaction" },
    { number: "24/7", label: "Support client" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          À propos de <span className="text-blue-600">YasserShoop</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          YasserShoop est né de la volonté de révolutionner l'expérience d'achat en ligne. 
          Nous nous engageons à offrir une plateforme moderne, sécurisée et intuitive pour 
          tous vos besoins shopping.
        </p>
      </div>

      {/* Mission Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Mission</h2>
          <div className="space-y-4 text-gray-600">
            <p>
              Nous croyons que le shopping en ligne doit être simple, agréable et fiable. 
              C'est pourquoi nous avons créé YasserShoop : une plateforme qui combine 
              technologie moderne et service client exceptionnel.
            </p>
            <p>
              Notre équipe travaille sans relâche pour vous proposer une sélection 
              curatée de produits de qualité, des vêtements tendance aux dernières 
              innovations en électroménager.
            </p>
            <div className="flex items-center space-x-2 text-blue-600">
              <Heart className="h-5 w-5" />
              <span className="font-medium">Fait avec passion depuis 2023</span>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <img
            src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="Notre équipe"
            className="rounded-2xl shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-4 rounded-xl">
            <Globe className="h-8 w-8 mb-2" />
            <div className="text-sm font-medium">Disponible 24/7</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
              <div className="text-blue-100">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Pourquoi choisir YasserShoop ?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center group">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Values */}
      <div className="bg-gray-50 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Nos Valeurs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Client au centre</h3>
            <p className="text-gray-600 text-sm">
              Votre satisfaction est notre priorité absolue
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Excellence</h3>
            <p className="text-gray-600 text-sm">
              Nous visons l'excellence dans chaque interaction
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Innovation</h3>
            <p className="text-gray-600 text-sm">
              Toujours à la pointe de la technologie
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
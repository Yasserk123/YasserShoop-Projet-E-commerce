import React, { useState, useEffect } from 'react';
import { CartProvider } from './contexts/CartContext';
import { ApiService } from './services/api';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartModal from './components/CartModal';
import OrderTracking from './components/OrderTracking';
import About from './components/About';
import AuthModal from './components/AuthModal';
import { Product, Category, Order } from './types';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Load user and initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const currentUser = await ApiService.getCurrentUser();
        setUser(currentUser);
        
        const productsData = await ApiService.getProducts();
        setProducts(productsData);
        setFilteredProducts(productsData);
        
        if (currentUser) {
          const ordersData = await ApiService.getOrders();
          setOrders(ordersData);
        }
      } catch (error) {
        console.error('Error loading initial data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);
  useEffect(() => {
    const filterProducts = async () => {
      try {
        const filtered = await ApiService.getProducts(
          selectedCategory === 'all' ? undefined : selectedCategory,
          searchQuery || undefined
        );
        setFilteredProducts(filtered);
      } catch (error) {
        console.error('Error filtering products:', error);
      }
    };

    filterProducts();
  }, [selectedCategory, searchQuery]);

  const handleOrderComplete = async (order: Order) => {
    try {
      const newOrder = await ApiService.createOrder(
        order.items,
        order.total,
        order.shippingAddress
      );
      setOrders(prev => [newOrder, ...prev]);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Erreur lors de la création de la commande');
    }
  };

  const handleShopNow = () => {
    setCurrentView('products');
  };

  const handleAuthSuccess = async () => {
    const currentUser = await ApiService.getCurrentUser();
    setUser(currentUser);
    
    if (currentUser) {
      const ordersData = await ApiService.getOrders();
      setOrders(ordersData);
    }
  };

  const handleSignOut = async () => {
    await ApiService.signOut();
    setUser(null);
    setOrders([]);
    setCurrentView('home');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }
  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <Hero onShopNow={handleShopNow} />;
      case 'products':
        return (
          <ProductGrid
            products={filteredProducts}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        );
      case 'orders':
        return <OrderTracking orders={orders} />;
      case 'about':
        return <About />;
      default:
        return <Hero onShopNow={handleShopNow} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header
          onCartOpen={() => setIsCartOpen(true)}
          onAuthOpen={() => setIsAuthOpen(true)}
          onSearch={setSearchQuery}
          currentView={currentView}
          onViewChange={setCurrentView}
          user={user}
          onSignOut={handleSignOut}
        />
        
        <main>
          {renderCurrentView()}
        </main>

        <CartModal
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onOrderComplete={handleOrderComplete}
        />

        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onAuthSuccess={handleAuthSuccess}
        />

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">YasserShoop</h3>
                <p className="text-gray-300">
                  Votre plateforme e-commerce de confiance pour tous vos achats en ligne.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Navigation</h4>
                <div className="space-y-2 text-gray-300">
                  <button onClick={() => setCurrentView('home')} className="block hover:text-white">
                    Accueil
                  </button>
                  <button onClick={() => setCurrentView('products')} className="block hover:text-white">
                    Produits
                  </button>
                  <button onClick={() => setCurrentView('about')} className="block hover:text-white">
                    À Propos
                  </button>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Catégories</h4>
                <div className="space-y-2 text-gray-300">
                  <div>Vêtements</div>
                  <div>Accessoires</div>
                  <div>Électroménager</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <div className="space-y-2 text-gray-300">
                  <div>support@yassershoop.com</div>
                  <div>01 23 45 67 89</div>
                  <div>7j/7 - 24h/24</div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-300">
              <p>&copy; 2024 YasserShoop. Tous droits réservés.</p>
            </div>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}

export default App;
/*
  # Schema initial pour YasserShoop

  1. Nouvelles Tables
    - `users` - Utilisateurs de la plateforme
    - `products` - Catalogue des produits
    - `orders` - Commandes des clients
    - `order_items` - Articles dans chaque commande

  2. Sécurité
    - Activation de RLS sur toutes les tables
    - Politiques pour l'authentification et l'autorisation
    - Protection des données utilisateur

  3. Fonctionnalités
    - Gestion complète du catalogue produits
    - Système de commandes avec suivi
    - Authentification utilisateur sécurisée
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id serial PRIMARY KEY,
  name text NOT NULL,
  price decimal(10,2) NOT NULL CHECK (price > 0),
  image text NOT NULL,
  category text NOT NULL CHECK (category IN ('clothing', 'accessories', 'electronics')),
  description text NOT NULL,
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  rating decimal(2,1) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  total decimal(10,2) NOT NULL CHECK (total > 0),
  status text NOT NULL DEFAULT 'preparing' CHECK (status IN ('preparing', 'shipped', 'in-transit', 'delivered')),
  tracking_number text UNIQUE NOT NULL,
  shipping_address jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id serial PRIMARY KEY,
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  product_id integer REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL CHECK (quantity > 0),
  price decimal(10,2) NOT NULL CHECK (price > 0),
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Products policies (public read, admin write)
CREATE POLICY "Anyone can read products"
  ON products
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Orders policies
CREATE POLICY "Users can read own orders"
  ON orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders"
  ON orders
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Order items policies
CREATE POLICY "Users can read own order items"
  ON order_items
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create order items for own orders"
  ON order_items
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

-- Insert sample products
INSERT INTO products (name, price, image, category, description, stock, rating) VALUES
('T-shirt Premium Coton Bio', 29.99, 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400', 'clothing', 'T-shirt confortable en coton bio, coupe moderne et élégante', 25, 4.8),
('Jean Slim Fit Stretch', 79.99, 'https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=400', 'clothing', 'Jean moderne avec technologie stretch pour un confort optimal', 18, 4.6),
('Veste Élégante Femme', 129.99, 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400', 'clothing', 'Veste élégante parfaite pour le bureau ou les occasions spéciales', 12, 4.9),
('Robe d''Été Fleurie', 59.99, 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400', 'clothing', 'Robe légère et confortable pour les beaux jours', 20, 4.7),
('Montre Connectée Sport', 199.99, 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400', 'accessories', 'Montre connectée avec suivi fitness et notifications intelligentes', 30, 4.5),
('Sac à Main Cuir Premium', 149.99, 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400', 'accessories', 'Sac à main en cuir véritable, design intemporel et élégant', 15, 4.8),
('Lunettes de Soleil Polarisées', 89.99, 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400', 'accessories', 'Protection UV100% avec verres polarisés pour une vision optimale', 35, 4.6),
('Écharpe Cachemire Luxe', 79.99, 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400', 'accessories', 'Écharpe en cachemire doux et chaud, parfaite pour l''hiver', 22, 4.9),
('Robot Aspirateur Intelligent', 299.99, 'https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=400', 'electronics', 'Robot aspirateur avec navigation intelligente et contrôle via app', 8, 4.7),
('Machine à Café Expresso', 449.99, 'https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=400', 'electronics', 'Machine à expresso professionnelle pour un café parfait à la maison', 6, 4.8),
('Blender Haute Performance', 179.99, 'https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=400', 'electronics', 'Blender puissant pour smoothies, soupes et préparations culinaires', 14, 4.5),
('Purificateur d''Air Smart', 229.99, 'https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=400', 'electronics', 'Purificateur d''air intelligent avec filtres HEPA et contrôle app', 11, 4.6);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product_id ON order_items(product_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
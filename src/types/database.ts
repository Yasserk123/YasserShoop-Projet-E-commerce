export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: number;
          name: string;
          price: number;
          image: string;
          category: string;
          description: string;
          stock: number;
          rating: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          price: number;
          image: string;
          category: string;
          description: string;
          stock: number;
          rating: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          name?: string;
          price?: number;
          image?: string;
          category?: string;
          description?: string;
          stock?: number;
          rating?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          total: number;
          status: 'preparing' | 'shipped' | 'in-transit' | 'delivered';
          tracking_number: string;
          shipping_address: any;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          total: number;
          status?: 'preparing' | 'shipped' | 'in-transit' | 'delivered';
          tracking_number: string;
          shipping_address: any;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          total?: number;
          status?: 'preparing' | 'shipped' | 'in-transit' | 'delivered';
          tracking_number?: string;
          shipping_address?: any;
          created_at?: string;
          updated_at?: string;
        };
      };
      order_items: {
        Row: {
          id: number;
          order_id: string;
          product_id: number;
          quantity: number;
          price: number;
          created_at: string;
        };
        Insert: {
          id?: number;
          order_id: string;
          product_id: number;
          quantity: number;
          price: number;
          created_at?: string;
        };
        Update: {
          id?: number;
          order_id?: string;
          product_id?: number;
          quantity?: number;
          price?: number;
          created_at?: string;
        };
      };
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
// ── Supabase Database Types ──
// Wygeneruj ponownie: npx supabase gen types typescript --project-id YOUR_ID > types.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          role: "buyer" | "seller" | "admin";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "buyer" | "seller" | "admin";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "buyer" | "seller" | "admin";
          created_at?: string;
          updated_at?: string;
        };
      };
      artisans: {
        Row: {
          id: string;
          user_id: string;
          slug: string;
          name: string;
          city: string;
          specialty: string;
          bio: string;
          long_bio: string | null;
          image_url: string | null;
          workshop_image_url: string | null;
          verified: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          slug: string;
          name: string;
          city: string;
          specialty: string;
          bio: string;
          long_bio?: string | null;
          image_url?: string | null;
          workshop_image_url?: string | null;
          verified?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          slug?: string;
          name?: string;
          city?: string;
          specialty?: string;
          bio?: string;
          long_bio?: string | null;
          image_url?: string | null;
          workshop_image_url?: string | null;
          verified?: boolean;
          created_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          artisan_id: string;
          slug: string;
          name: string;
          description: string;
          price: number;
          category_slug: string;
          image_url: string;
          images: string[];
          materials: string[];
          shipping: string;
          stock: number;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          artisan_id: string;
          slug: string;
          name: string;
          description: string;
          price: number;
          category_slug: string;
          image_url: string;
          images?: string[];
          materials?: string[];
          shipping?: string;
          stock?: number;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          artisan_id?: string;
          slug?: string;
          name?: string;
          description?: string;
          price?: number;
          category_slug?: string;
          image_url?: string;
          images?: string[];
          materials?: string[];
          shipping?: string;
          stock?: number;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          slug: string;
          name: string;
          image_url: string | null;
          sort_order: number;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          image_url?: string | null;
          sort_order?: number;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: string;
          image_url?: string | null;
          sort_order?: number;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          status: "pending" | "paid" | "shipped" | "delivered" | "cancelled";
          total: number;
          shipping_address: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          status?: "pending" | "paid" | "shipped" | "delivered" | "cancelled";
          total: number;
          shipping_address: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          status?: "pending" | "paid" | "shipped" | "delivered" | "cancelled";
          total?: number;
          shipping_address?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          quantity: number;
          unit_price: number;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id: string;
          quantity: number;
          unit_price: number;
        };
        Update: {
          id?: string;
          order_id?: string;
          product_id?: string;
          quantity?: number;
          unit_price?: number;
        };
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          subscribed_at: string;
          active: boolean;
        };
        Insert: {
          id?: string;
          email: string;
          subscribed_at?: string;
          active?: boolean;
        };
        Update: {
          id?: string;
          email?: string;
          subscribed_at?: string;
          active?: boolean;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: "buyer" | "seller" | "admin";
      order_status: "pending" | "paid" | "shipped" | "delivered" | "cancelled";
    };
  };
}

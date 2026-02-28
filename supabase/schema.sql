-- ══════════════════════════════════════════════════════════════════
-- WYROBY — Supabase Database Schema
-- Uruchom ten plik w SQL Editor w Supabase Dashboard
-- ══════════════════════════════════════════════════════════════════

-- ── Enums ──
CREATE TYPE public.user_role AS ENUM ('buyer', 'seller', 'admin');
CREATE TYPE public.order_status AS ENUM ('pending', 'paid', 'shipped', 'delivered', 'cancelled');

-- ── Profiles ──
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role user_role DEFAULT 'buyer',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Publiczny odczyt profili" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Użytkownik edytuje swój profil" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Auto-tworzenie profilu po rejestracji
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ── Categories ──
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  image_url TEXT,
  sort_order INT DEFAULT 0
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Publiczny odczyt kategorii" ON public.categories
  FOR SELECT USING (true);

-- ── Artisans ──
CREATE TABLE public.artisans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  specialty TEXT NOT NULL,
  bio TEXT NOT NULL,
  long_bio TEXT,
  image_url TEXT,
  workshop_image_url TEXT,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.artisans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Publiczny odczyt rzemieślników" ON public.artisans
  FOR SELECT USING (true);

CREATE POLICY "Rzemieślnik edytuje swój profil" ON public.artisans
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Rzemieślnik tworzy profil" ON public.artisans
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ── Products ──
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  artisan_id UUID NOT NULL REFERENCES public.artisans(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL CHECK (price > 0),
  category_slug TEXT NOT NULL REFERENCES public.categories(slug),
  image_url TEXT NOT NULL,
  images TEXT[] DEFAULT '{}',
  materials TEXT[] DEFAULT '{}',
  shipping TEXT DEFAULT 'Wysyłka w 3-5 dni roboczych.',
  stock INT DEFAULT 1 CHECK (stock >= 0),
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Publiczny odczyt aktywnych produktów" ON public.products
  FOR SELECT USING (active = true);

CREATE POLICY "Rzemieślnik zarządza produktami" ON public.products
  FOR ALL USING (
    artisan_id IN (SELECT id FROM public.artisans WHERE user_id = auth.uid())
  );

-- Indeksy dla wydajności
CREATE INDEX idx_products_category ON public.products(category_slug);
CREATE INDEX idx_products_artisan ON public.products(artisan_id);
CREATE INDEX idx_products_slug ON public.products(slug);

-- ── Orders ──
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id),
  status order_status DEFAULT 'pending',
  total NUMERIC(10,2) NOT NULL CHECK (total >= 0),
  shipping_address JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Użytkownik widzi swoje zamówienia" ON public.orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Użytkownik tworzy zamówienie" ON public.orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ── Order Items ──
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(10,2) NOT NULL CHECK (unit_price > 0)
);

ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Użytkownik widzi elementy zamówienia" ON public.order_items
  FOR SELECT USING (
    order_id IN (SELECT id FROM public.orders WHERE user_id = auth.uid())
  );

-- ── Newsletter ──
CREATE TABLE public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMPTZ DEFAULT now(),
  active BOOLEAN DEFAULT true
);

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Tylko wstawianie z API (anon key)
CREATE POLICY "Newsletter — zapis" ON public.newsletter_subscribers
  FOR INSERT WITH CHECK (true);

-- ── Auto-update updated_at ──
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ── Seed: Kategorie ──
INSERT INTO public.categories (slug, name, sort_order) VALUES
  ('meble', 'Meble', 1),
  ('ceramika', 'Ceramika', 2),
  ('bizuteria', 'Biżuteria', 3),
  ('tekstylia', 'Tekstylia', 4),
  ('dekoracje', 'Dekoracje', 5),
  ('drewno', 'Drewno', 6),
  ('kamien', 'Kamień', 7),
  ('zywica', 'Żywica', 8);

// ── Mock data — do zastąpienia przez Supabase ──

export type Product = {
  id: string;
  slug: string;
  name: string;
  artisan: string;
  artisanSlug: string;
  price: number;
  category: string;
  categorySlug: string;
  image: string;
  images: string[];
  verified: boolean;
  description: string;
  materials: string[];
  shipping: string;
};

export type Artisan = {
  id: string;
  slug: string;
  name: string;
  city: string;
  specialty: string;
  bio: string;
  longBio: string;
  image: string;
  workshopImage: string;
};

export const categories = [
  { name: "Meble", slug: "meble" },
  { name: "Ceramika", slug: "ceramika" },
  { name: "Biżuteria", slug: "bizuteria" },
  { name: "Tekstylia", slug: "tekstylia" },
  { name: "Dekoracje", slug: "dekoracje" },
  { name: "Drewno", slug: "drewno" },
  { name: "Kamień", slug: "kamien" },
  { name: "Żywica", slug: "zywica" },
];

export const products: Product[] = [
  {
    id: "1", slug: "misa-debowa-sloje-czasu",
    name: "Misa Dębowa 'Słoje Czasu'",
    artisan: "Jan Kowalski", artisanSlug: "jan-kowalski",
    price: 350, category: "Drewno", categorySlug: "drewno",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605627079912-97c3810a11a4?q=80&w=800&auto=format&fit=crop",
    ],
    verified: true,
    description: "Ręcznie toczona misa z dębowego drewna. Każdy egzemplarz jest unikatowy — słoje opowiadają historię drzewa, które rosło ponad 80 lat. Wykończona naturalnym olejem lnianym.",
    materials: ["Dąb", "Olej lniany"],
    shipping: "Wysyłka w 3-5 dni roboczych. Ubezpieczona przesyłka kurierska.",
  },
  {
    id: "2", slug: "wazon-polnocny-wiatr",
    name: "Wazon 'Północny Wiatr'",
    artisan: "Anna Nowak", artisanSlug: "anna-nowak",
    price: 280, category: "Ceramika", categorySlug: "ceramika",
    image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?q=80&w=800&auto=format&fit=crop",
    ],
    verified: true,
    description: "Wazon inspirowany surowością polskiego Bałtyku. Formowany ręcznie z kamionki, szkliwiony w technice raku. Każdy egzemplarz różni się niepowtarzalnym wzorem spękań.",
    materials: ["Kamionka", "Szkliwo raku"],
    shipping: "Wysyłka w 5-7 dni roboczych. Starannie zabezpieczony.",
  },
  {
    id: "3", slug: "miska-ceramiczna-ugier",
    name: "Miska Ceramiczna 'Ugier'",
    artisan: "Zofia Wiśniewska", artisanSlug: "zofia-wisniewska",
    price: 190, category: "Ceramika", categorySlug: "ceramika",
    image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?q=80&w=800&auto=format&fit=crop",
    ],
    verified: false,
    description: "Miska z ceramiki w ciepłym odcieniu ugru. Idealna na sałatki, owoce lub jako element dekoracyjny. Bezpieczna do kontaktu z żywnością.",
    materials: ["Ceramika", "Szkliwo bezołowiowe"],
    shipping: "Wysyłka w 3-5 dni roboczych.",
  },
  {
    id: "4", slug: "stolik-kawowy-orzech",
    name: "Stolik Kawowy z Orzecha",
    artisan: "Marek Kamiński", artisanSlug: "marek-kaminski",
    price: 1200, category: "Meble", categorySlug: "meble",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop",
    ],
    verified: true,
    description: "Stolik kawowy z litego drewna orzechowego. Minimalistyczny design z subtelnym ukłonem w stronę japońskiej estetyki wabi-sabi. Nogi stalowe, malowane proszkowo na czarno.",
    materials: ["Orzech włoski", "Stal malowana proszkowo", "Olej twardy"],
    shipping: "Wysyłka w 7-14 dni roboczych. Dostawa kurierem dwuosobowym.",
  },
  {
    id: "5", slug: "zestaw-ceramiczny-ziemia",
    name: "Zestaw Ceramiczny 'Ziemia'",
    artisan: "Pracownia Gliny", artisanSlug: "pracownia-gliny",
    price: 450, category: "Ceramika", categorySlug: "ceramika",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=800&auto=format&fit=crop",
    ],
    verified: true,
    description: "Zestaw 4 misek i 4 talerzy w odcieniach ziemi. Ręcznie formowane, wypalane w piecu drewnianym. Każdy element nosi ślad ognia i ludzkiej ręki.",
    materials: ["Kamionka", "Szkliwo naturalne", "Popiół drzewny"],
    shipping: "Wysyłka w 5-7 dni roboczych.",
  },
  {
    id: "6", slug: "lampa-wisząca-las",
    name: "Lampa Wisząca 'Las'",
    artisan: "Tomek Młynarz", artisanSlug: "tomek-mlynarz",
    price: 680, category: "Dekoracje", categorySlug: "dekoracje",
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80&w=800",
    ],
    verified: true,
    description: "Lampa wisząca z giętego drewna jesionowego. Klosz tworzy subtelną grę światła i cienia inspirowaną koronami drzew. Kabel tekstylny w kolorze antracytowym.",
    materials: ["Jesion", "Kabel tekstylny", "Oprawka E27"],
    shipping: "Wysyłka w 7-10 dni roboczych.",
  },
  {
    id: "7", slug: "bransoletka-bursztyn-morski",
    name: "Bransoletka 'Bursztyn Morski'",
    artisan: "Ewa Zielińska", artisanSlug: "ewa-zielinska",
    price: 320, category: "Biżuteria", categorySlug: "bizuteria",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
    ],
    verified: true,
    description: "Bransoletka z naturalnym bałtyckim bursztynem osadzonym w ręcznie kutym srebrze. Każdy kamień dobierany indywidualnie.",
    materials: ["Srebro 925", "Bursztyn bałtycki"],
    shipping: "Wysyłka w 3-5 dni roboczych.",
  },
  {
    id: "8", slug: "taca-zywica-ocean",
    name: "Taca 'Żywicowy Ocean'",
    artisan: "Andrzej Kowal", artisanSlug: "andrzej-kowal",
    price: 420, category: "Żywica", categorySlug: "zywica",
    image: "https://images.unsplash.com/photo-1590845947698-8924d7409b56?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1590845947698-8924d7409b56?auto=format&fit=crop&q=80&w=800",
    ],
    verified: true,
    description: "Taca z drewna oliwnego i żywicy epoksydowej w odcieniach oceanu. Efekt fali uzyskany techniką wielowarstwowego odlewu.",
    materials: ["Drewno oliwne", "Żywica epoksydowa", "Pigmenty mineralne"],
    shipping: "Wysyłka w 5-7 dni roboczych.",
  },
];

export const artisans: Artisan[] = [
  {
    id: "1", slug: "tomek-mlynarz",
    name: "Tomek Młynarz", city: "Kraków", specialty: "Stolarstwo",
    bio: "W drewnie zaklęta jest historia, którą staram się opowiedzieć.",
    longBio: "Tomek Młynarz to krakowski stolarz trzeciego pokolenia. Jego warsztat mieści się w starej kamienicy na Kazimierzu, gdzie od ponad 60 lat rodzina Młynarzów tworzy meble i przedmioty użytkowe z drewna. Tomek łączy tradycyjne techniki stolarskie z nowoczesnym wzornictwem, tworząc meble, które są zarówno funkcjonalne, jak i piękne.",
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80&w=800",
    workshopImage: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "2", slug: "maja-kwiatkowska",
    name: "Maja Kwiatkowska", city: "Wrocław", specialty: "Ceramika",
    bio: "Glina uczy pokory i cierpliwości.",
    longBio: "Maja odkryła ceramikę podczas studiów na ASP we Wrocławiu i od tego czasu poświęciła się jej całkowicie. Jej pracownia to miejsce, gdzie czas płynie wolniej — każdy wyrób powstaje w skupieniu i z szacunkiem dla materiału. Specjalizuje się w ceramice użytkowej inspirowanej japońską estetyką wabi-sabi.",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800",
    workshopImage: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "3", slug: "andrzej-kowal",
    name: "Andrzej Kowal", city: "Gdańsk", specialty: "Kaletnictwo",
    bio: "Skóra to materiał szlachetny, który starzeje się z godnością.",
    longBio: "Andrzej jest kaletnikiem z 15-letnim doświadczeniem. Pracuje wyłącznie ze skórą roślinnie garbowaną, importowaną z włoskich garbarni. Każdy portfel, pasek czy torba jest szyta ręcznie, a skóra patynuje się z czasem, nabierając unikalnego charakteru.",
    image: "https://images.unsplash.com/photo-1590845947698-8924d7409b56?auto=format&fit=crop&q=80&w=800",
    workshopImage: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "4", slug: "ewa-zielinska",
    name: "Ewa Zielińska", city: "Poznań", specialty: "Biżuteria",
    bio: "Inspiruje mnie natura i jej niedoskonałość.",
    longBio: "Ewa tworzy biżuterię inspirowaną naturą — jej asymetrycznością, fakturą i organicznymi formami. Pracuje głównie w srebrze i złocie, łącząc je z naturalnymi kamieniami. Jej kolekcje to hołd dla bałtyckiego wybrzeża i polskich łąk.",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop",
    workshopImage: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=1200",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getArtisanBySlug(slug: string): Artisan | undefined {
  return artisans.find((a) => a.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsByArtisan(artisanSlug: string): Product[] {
  return products.filter((p) => p.artisanSlug === artisanSlug);
}

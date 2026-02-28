export type Review = {
  id: string;
  productSlug: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  helpful: number;
  verified: boolean;
};

export const reviews: Review[] = [
  {
    id: "r1",
    productSlug: "misa-debowa-sloje-czasu",
    author: "Katarzyna M.",
    avatar: "KM",
    rating: 5,
    date: "12 lut 2026",
    text: "Przepiękna misa! Słoje drewna tworzą niesamowity wzór. Jakość wykonania na najwyższym poziomie. Każdy gość pyta skąd ją mam.",
    helpful: 8,
    verified: true,
  },
  {
    id: "r2",
    productSlug: "misa-debowa-sloje-czasu",
    author: "Tomasz W.",
    avatar: "TW",
    rating: 4,
    date: "3 lut 2026",
    text: "Bardzo ładna, jedynie czas dostawy mógłby być krótszy. Produkt sam w sobie jest świetny — ciężki, solidny, przyjemny w dotyku.",
    helpful: 3,
    verified: true,
  },
  {
    id: "r3",
    productSlug: "wazon-polnocny-wiatr",
    author: "Anna P.",
    avatar: "AP",
    rating: 5,
    date: "18 lut 2026",
    text: "Wazon jest jeszcze piękniejszy na żywo niż na zdjęciach. Technika raku nadaje mu niepowtarzalny charakter. Idealny prezent.",
    helpful: 12,
    verified: true,
  },
  {
    id: "r4",
    productSlug: "wazon-polnocny-wiatr",
    author: "Michał K.",
    avatar: "MK",
    rating: 5,
    date: "8 lut 2026",
    text: "Kupiłem dla żony na rocznicę. Była zachwycona! Piękne spękania, każdy wazon jest naprawdę unikalny.",
    helpful: 6,
    verified: false,
  },
  {
    id: "r5",
    productSlug: "stolik-kawowy-orzech",
    author: "Ewa D.",
    avatar: "ED",
    rating: 5,
    date: "22 sty 2026",
    text: "Absolutna perełka. Drewno orzechowe jest cudowne, nogi stalowe idealnie kontrastują. Stolik przyciąga wzrok w każdym wnętrzu.",
    helpful: 15,
    verified: true,
  },
  {
    id: "r6",
    productSlug: "stolik-kawowy-orzech",
    author: "Piotr Z.",
    avatar: "PZ",
    rating: 4,
    date: "15 sty 2026",
    text: "Świetna jakość wykonania. Mały minus za cenę, ale rozumiem że to ręczna robota. Zdecydowanie warto.",
    helpful: 4,
    verified: true,
  },
  {
    id: "r7",
    productSlug: "bransoletka-bursztyn-morski",
    author: "Marta S.",
    avatar: "MS",
    rating: 5,
    date: "20 lut 2026",
    text: "Noszę ją codziennie! Bursztyn pięknie łapie światło. Srebrna oprawa bardzo elegancka i wygodna.",
    helpful: 9,
    verified: true,
  },
  {
    id: "r8",
    productSlug: "lampa-wisząca-las",
    author: "Jakub L.",
    avatar: "JL",
    rating: 5,
    date: "10 lut 2026",
    text: "Lampa tworzy magiczną atmosferę w salonie. Cienie na ścianach wyglądają jak las. Montaż prosty, kabel tekstylny premium.",
    helpful: 11,
    verified: true,
  },
  {
    id: "r9",
    productSlug: "taca-zywica-ocean",
    author: "Natalia R.",
    avatar: "NR",
    rating: 5,
    date: "5 lut 2026",
    text: "WOW! Efekt oceanu jest hipnotyzujący. Zdjęcia nie oddają piękna tej tacy. Każda warstwa żywicy tworzy głębię.",
    helpful: 7,
    verified: true,
  },
  {
    id: "r10",
    productSlug: "zestaw-ceramiczny-ziemia",
    author: "Dorota B.",
    avatar: "DB",
    rating: 4,
    date: "28 sty 2026",
    text: "Piękny zestaw. Każdy element jest inny, co nadaje charakteru. Drobna uwaga — miski mają lekko różne rozmiary, ale to chyba urok rękodzieła.",
    helpful: 5,
    verified: true,
  },
  {
    id: "r11",
    productSlug: "miska-ceramiczna-ugier",
    author: "Agnieszka T.",
    avatar: "AT",
    rating: 5,
    date: "14 lut 2026",
    text: "Kolor ugru jest ciepły i przytulny. Miska idealnie nadaje się na owoce na stole. Bardzo dobrze wykonana.",
    helpful: 3,
    verified: true,
  },
];

export function getReviewsByProduct(productSlug: string): Review[] {
  return reviews.filter((r) => r.productSlug === productSlug);
}

export function getAverageRating(productSlug: string): number {
  const productReviews = getReviewsByProduct(productSlug);
  if (productReviews.length === 0) return 0;
  return productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
}

export function getRatingDistribution(productSlug: string): Record<number, number> {
  const productReviews = getReviewsByProduct(productSlug);
  const dist: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  productReviews.forEach((r) => { dist[r.rating]++; });
  return dist;
}

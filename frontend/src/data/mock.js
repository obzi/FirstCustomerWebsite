export const siteConfig = {
  name: "Marino Barber Shop",
  tagline: "Precizní střihy a osobní grooming pro moderního muže",
  subtitle: "v srdci Králova Poli",
  phone: "+420 773 972 272",
  address: "Poděbradova 542/65",
  city: "612 00 Brno – Královo Pole",
  bookingUrl: "https://marinobarber-shop.reservio.com",
  mapsUrl: "https://www.google.com/maps/place/Marino+Barber+Shop/@49.2195768,16.5950646,841m/data=!3m1!1e3!4m10!1m2!2m1!1sbarber!3m6!1s0x471295e11abe5dbb:0x1442c8d0fd6dfc01!8m2!3d49.2195771!4d16.5992546",
  mapsEmbedUrl: "https://maps.google.com/maps?q=Marino+Barber+Shop,+Pod%C4%9Bbradova+542/65,+Brno&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export const services = [
  {
    id: 1,
    name: "Stříhání",
    nameEn: "Haircut",
    description: "Klasický pánský střih přizpůsobený vašemu stylu.",
    price: 650,
    currency: "Kč",
    category: "haircut",
  },
  {
    id: 2,
    name: "Stříhání + úprava vousů",
    nameEn: "Haircut + Beard Trim",
    description: "Kombinace precizního střihu vlasů a úpravy vousů.",
    price: 950,
    currency: "Kč",
    category: "combo",
  },
  {
    id: 3,
    name: "Úprava vousů",
    nameEn: "Beard Trim",
    description: "Tvarování a úprava vousů podle vašeho přání.",
    price: 450,
    currency: "Kč",
    category: "beard",
  },
  {
    id: 4,
    name: "Jen boky",
    nameEn: "Fade Only",
    description: "Střih pouze boků strojkem – bez umytí vlasů.",
    price: 450,
    currency: "Kč",
    category: "special",
  },
  {
    id: 5,
    name: "Jen boky + úprava vousů",
    nameEn: "Fade Only + Beard Trim",
    description: "Fade střih boků se souběžnou úpravou vousů.",
    price: 750,
    currency: "Kč",
    category: "combo",
  },
  {
    id: 6,
    name: "Full Service",
    nameEn: "Full Service",
    description: "Kompletní servis: střih, úprava vousů nebo hladké holení, úprava obočí, depilace nosu a další péče.",
    price: 1200,
    currency: "Kč",
    category: "premium",
    featured: true,
  },
];

export const openingHours = [
  { day: "Pondělí", hours: "09:00 – 18:00", isOpen: true },
  { day: "Úterý", hours: "09:00 – 18:00", isOpen: true },
  { day: "Středa", hours: "09:00 – 18:00", isOpen: true },
  { day: "Čtvrtek", hours: "09:00 – 18:00", isOpen: true },
  { day: "Pátek", hours: "09:00 – 14:00", isOpen: true },
  { day: "Sobota", hours: "Zavřeno", isOpen: false },
  { day: "Neděle", hours: "Zavřeno", isOpen: false },
];

export const testimonials = [
  {
    id: 1,
    name: "Martin K.",
    rating: 5,
    text: "Nejlepší barber shop v Brně! Profesionální přístup a vždy perfektní střih. Doporučuji každému.",
  },
  {
    id: 2,
    name: "Tomáš V.",
    rating: 5,
    text: "Skvělá atmosféra, přátelský tým a hlavně výborná práce. Chodím sem už rok a nikdy jsem nebyl zklamaný.",
  },
  {
    id: 3,
    name: "Petr N.",
    rating: 5,
    text: "Full Service je absolutní top. Kompletní péče od hlavy až k vousům. Odcházíte jako nový člověk.",
  },
  {
    id: 4,
    name: "Jakub M.",
    rating: 5,
    text: "Konečně jsem našel svého barbera. Přesně ví, co chci, a pokaždé to dopadne skvěle.",
  },
];

export const images = {
  hero: "https://images.unsplash.com/photo-1536520002442-39764a41e987?auto=format&fit=crop&w=1920&q=80",
  about: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?auto=format&fit=crop&w=800&q=80",
  tools: "https://images.pexels.com/photos/1319459/pexels-photo-1319459.jpeg?auto=compress&cs=tinysrgb&w=800",
  scissors: "https://images.unsplash.com/photo-1596362601603-b74f6ef166e4?auto=format&fit=crop&w=800&q=80",
  haircut: "https://images.pexels.com/photos/4625632/pexels-photo-4625632.jpeg?auto=compress&cs=tinysrgb&w=800",
  beard: "https://images.pexels.com/photos/3998415/pexels-photo-3998415.jpeg?auto=compress&cs=tinysrgb&w=800",
};

export const aboutContent = {
  title: "O nás",
  description: "Marino Barber Shop je prémiový pánský barber shop v Brně‑Králově Poli, kde se klade důraz na precizní střihy, profesionální úpravu vousů a osobní přístup ke každému klientovi.",
  extended: "Zkušený tým barberů nabízí profesionální péči o vaše vlasy a vousy – ať už chcete klasický střih, moderní fade, kompletní grooming nebo „full service" péči. Naši barbeři naslouchají vašim přáním a vždy doporučí nejlepší řešení podle typu vlasů i stylu, který si přejete.",
  whyUs: "V Marino Barber Shop se zaměřujeme na detail, styl a individuální přístup. Každý střih je šitý na míru vašim představám – bez kompromisů.",
};

export const stats = [
  { value: "5\u2605", label: "Hodnocení" },
  { value: "1000+", label: "Spokojených klientů" },
  { value: "6+", label: "Let zkušeností" },
];

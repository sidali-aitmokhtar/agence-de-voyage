import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

export type Language = 'en' | 'fr' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    // Home
    'home.title': 'Welcome to Our Travel Agency',
    'home.subtitle': 'Discover Amazing Destinations',
    'home.description': 'We offer the best travel experiences to destinations around the world. Plan your perfect trip with us.',
    'home.cta': 'Explore Our Services',
    // About
    'about.title': 'About Us',
    'about.subtitle': 'Your Trusted Travel Partner',
    'about.description': 'With years of experience in the travel industry, we are committed to providing exceptional travel experiences. Our team of experts is dedicated to making your journey unforgettable.',
    'about.mission': 'Our Mission',
    'about.mission.text': 'To make travel accessible and enjoyable for everyone, creating memories that last a lifetime.',
    'about.vision': 'Our Vision',
    'about.vision.text': 'To be the leading travel agency known for excellence, innovation, and customer satisfaction.',
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Everything You Need for Your Journey',
    'services.flights': 'Flight Booking',
    'services.flights.desc': 'Book flights to destinations worldwide with the best prices and flexible options.',
    'services.hotels': 'Hotel Reservations',
    'services.hotels.desc': 'Find the perfect accommodation for your stay, from luxury resorts to budget-friendly options.',
    'services.packages': 'Travel Packages',
    'services.packages.desc': 'Complete travel packages including flights, hotels, and activities for a hassle-free experience.',
    'services.tours': 'Guided Tours',
    'services.tours.desc': 'Explore destinations with our expert guides who will show you the best of each location.',
    // Destinations
    'destinations.title': 'Popular Destinations',
    'destinations.subtitle': 'Explore the World with Us',
    'destinations.paris': 'Paris, France',
    'destinations.tokyo': 'Tokyo, Japan',
    'destinations.newyork': 'New York, USA',
    'destinations.dubai': 'Dubai, UAE',
    'destinations.bali': 'Bali, Indonesia',
    'destinations.santorini': 'Santorini, Greece',
    // Footer
    'footer.about': 'About Us',
    'footer.about.desc': 'Your trusted travel partner for unforgettable journeys around the world.',
    'footer.quick.links': 'Quick Links',
    'footer.contact': 'Contact',
    'footer.address': '123 Travel Street, City, Country',
    'footer.phone': '+1 (555) 123-4567',
    'footer.email': 'info@travelagency.com',
    'footer.follow': 'Follow Us',
    'footer.rights': 'All rights reserved.',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.services': 'Services',
    // Home
    'home.title': 'Bienvenue dans Notre Agence de Voyage',
    'home.subtitle': 'Découvrez des Destinations Extraordinaires',
    'home.description': 'Nous offrons les meilleures expériences de voyage vers des destinations du monde entier. Planifiez votre voyage parfait avec nous.',
    'home.cta': 'Explorer Nos Services',
    // About
    'about.title': 'À Propos de Nous',
    'about.subtitle': 'Votre Partenaire de Voyage de Confiance',
    'about.description': 'Avec des années d\'expérience dans l\'industrie du voyage, nous nous engageons à fournir des expériences de voyage exceptionnelles. Notre équipe d\'experts est dédiée à rendre votre voyage inoubliable.',
    'about.mission': 'Notre Mission',
    'about.mission.text': 'Rendre le voyage accessible et agréable pour tous, en créant des souvenirs qui durent toute une vie.',
    'about.vision': 'Notre Vision',
    'about.vision.text': 'Être l\'agence de voyage leader connue pour l\'excellence, l\'innovation et la satisfaction client.',
    // Services
    'services.title': 'Nos Services',
    'services.subtitle': 'Tout Ce Dont Vous Avez Besoin pour Votre Voyage',
    'services.flights': 'Réservation de Vols',
    'services.flights.desc': 'Réservez des vols vers des destinations du monde entier aux meilleurs prix et avec des options flexibles.',
    'services.hotels': 'Réservations d\'Hôtels',
    'services.hotels.desc': 'Trouvez l\'hébergement parfait pour votre séjour, des resorts de luxe aux options économiques.',
    'services.packages': 'Forfaits de Voyage',
    'services.packages.desc': 'Forfaits de voyage complets incluant vols, hôtels et activités pour une expérience sans tracas.',
    'services.tours': 'Visites Guidées',
    'services.tours.desc': 'Explorez des destinations avec nos guides experts qui vous montreront le meilleur de chaque lieu.',
    // Destinations
    'destinations.title': 'Destinations Populaires',
    'destinations.subtitle': 'Explorez le Monde avec Nous',
    'destinations.paris': 'Paris, France',
    'destinations.tokyo': 'Tokyo, Japon',
    'destinations.newyork': 'New York, États-Unis',
    'destinations.dubai': 'Dubaï, Émirats Arabes Unis',
    'destinations.bali': 'Bali, Indonésie',
    'destinations.santorini': 'Santorin, Grèce',
    // Footer
    'footer.about': 'À Propos',
    'footer.about.desc': 'Votre partenaire de voyage de confiance pour des voyages inoubliables à travers le monde.',
    'footer.quick.links': 'Liens Rapides',
    'footer.contact': 'Contact',
    'footer.address': '123 Rue du Voyage, Ville, Pays',
    'footer.phone': '+1 (555) 123-4567',
    'footer.email': 'info@travelagency.com',
    'footer.follow': 'Suivez-Nous',
    'footer.rights': 'Tous droits réservés.',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'الخدمات',
    // Home
    'home.title': 'مرحباً بكم في وكالة السفر الخاصة بنا',
    'home.subtitle': 'اكتشفوا وجهات رائعة',
    'home.description': 'نوفر أفضل تجارب السفر إلى الوجهات حول العالم. خططوا لرحلتكم المثالية معنا.',
    'home.cta': 'استكشفوا خدماتنا',
    // About
    'about.title': 'من نحن',
    'about.subtitle': 'شريككم الموثوق في السفر',
    'about.description': 'مع سنوات من الخبرة في صناعة السفر، نحن ملتزمون بتقديم تجارب سفر استثنائية. فريقنا من الخبراء مكرس لجعل رحلتك لا تُنسى.',
    'about.mission': 'مهمتنا',
    'about.mission.text': 'جعل السفر في متناول الجميع وممتعاً، وخلق ذكريات تدوم مدى الحياة.',
    'about.vision': 'رؤيتنا',
    'about.vision.text': 'أن نكون وكالة السفر الرائدة المعروفة بالتميز والابتكار ورضا العملاء.',
    // Services
    'services.title': 'خدماتنا',
    'services.subtitle': 'كل ما تحتاجونه لرحلتكم',
    'services.flights': 'حجز الطيران',
    'services.flights.desc': 'احجزوا رحلات جوية إلى الوجهات حول العالم بأفضل الأسعار وخيارات مرنة.',
    'services.hotels': 'حجز الفنادق',
    'services.hotels.desc': 'اعثروا على الإقامة المثالية لإقامتكم، من المنتجعات الفاخرة إلى الخيارات الاقتصادية.',
    'services.packages': 'باقات السفر',
    'services.packages.desc': 'باقات سفر كاملة تشمل الطيران والفنادق والأنشطة لتجربة خالية من المتاعب.',
    'services.tours': 'جولات إرشادية',
    'services.tours.desc': 'استكشفوا الوجهات مع مرشدينا الخبراء الذين سيعرضون لكم أفضل ما في كل موقع.',
    // Destinations
    'destinations.title': 'الوجهات الشائعة',
    'destinations.subtitle': 'استكشفوا العالم معنا',
    'destinations.paris': 'باريس، فرنسا',
    'destinations.tokyo': 'طوكيو، اليابان',
    'destinations.newyork': 'نيويورك، الولايات المتحدة',
    'destinations.dubai': 'دبي، الإمارات العربية المتحدة',
    'destinations.bali': 'بالي، إندونيسيا',
    'destinations.santorini': 'سانتوريني، اليونان',
    // Footer
    'footer.about': 'من نحن',
    'footer.about.desc': 'شريككم الموثوق في السفر لرحلات لا تُنسى حول العالم.',
    'footer.quick.links': 'روابط سريعة',
    'footer.contact': 'اتصل بنا',
    'footer.address': '123 شارع السفر، المدينة، البلد',
    'footer.phone': '+1 (555) 123-4567',
    'footer.email': 'info@travelagency.com',
    'footer.follow': 'تابعونا',
    'footer.rights': 'جميع الحقوق محفوظة.',
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};


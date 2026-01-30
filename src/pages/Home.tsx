import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useThemeColors } from '../hooks/useThemeColors';
import ServiceImage from '../components/ServiceImage';
import DestinationCard from '../components/DestinationCard';

const Home = () => {
  const { t } = useLanguage();
  const colors = useThemeColors();

  const destinations = [
    {
      name: t('destinations.paris'),
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop',
    },
    {
      name: t('destinations.tokyo'),
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop',
    },
    {
      name: t('destinations.newyork'),
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop',
    },
    {
      name: t('destinations.dubai'),
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop',
    },
    {
      name: t('destinations.bali'),
      image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&h=600&fit=crop',
    },
    {
      name: t('destinations.santorini'),
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative text-white py-12 sm:py-16 md:py-20 overflow-hidden"
        style={{
          background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`,
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&h=1080&fit=crop"
            alt="Travel"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6"
            style={{ color: colors.textInverse }}
          >
            {t('home.title')}
          </h1>
          <p
            className="text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6 md:mb-8"
            style={{ color: colors.textInverse, opacity: 0.95 }}
          >
            {t('home.subtitle')}
          </p>
          <p
            className="text-base sm:text-lg mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto px-4"
            style={{ color: colors.textInverse, opacity: 0.9 }}
          >
            {t('home.description')}
          </p>
          <Link
            to="/services"
            className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold transition-colors shadow-lg"
            style={{
              backgroundColor: colors.textInverse,
              color: colors.primary,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '0.9';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
          >
            {t('home.cta')}
          </Link>
        </div>
      </section>

      {/* Destinations Section */}
      <section
        className="py-12 sm:py-16"
        style={{ backgroundColor: colors.backgroundSecondary }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4"
              style={{ color: colors.text }}
            >
              {t('destinations.title')}
            </h2>
            <p
              className="text-lg sm:text-xl px-4"
              style={{ color: colors.textSecondary }}
            >
              {t('destinations.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {destinations.map((destination, index) => (
              <DestinationCard
                key={index}
                name={destination.name}
                image={destination.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        className="py-12 sm:py-16"
        style={{ backgroundColor: colors.background }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div
              className="text-center p-4 sm:p-6 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              style={{ backgroundColor: colors.backgroundSecondary }}
            >
              <ServiceImage type="flight" className="mb-4" />
              <h3
                className="text-lg sm:text-xl font-semibold mb-2"
                style={{ color: colors.text }}
              >
                {t('services.flights')}
              </h3>
              <p
                className="text-sm sm:text-base"
                style={{ color: colors.textSecondary }}
              >
                {t('services.flights.desc')}
              </p>
            </div>
            <div
              className="text-center p-4 sm:p-6 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              style={{ backgroundColor: colors.backgroundSecondary }}
            >
              <ServiceImage type="hotel" className="mb-4" />
              <h3
                className="text-lg sm:text-xl font-semibold mb-2"
                style={{ color: colors.text }}
              >
                {t('services.hotels')}
              </h3>
              <p
                className="text-sm sm:text-base"
                style={{ color: colors.textSecondary }}
              >
                {t('services.hotels.desc')}
              </p>
            </div>
            <div
              className="text-center p-4 sm:p-6 rounded-lg overflow-hidden hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1"
              style={{ backgroundColor: colors.backgroundSecondary }}
            >
              <ServiceImage type="package" className="mb-4" />
              <h3
                className="text-lg sm:text-xl font-semibold mb-2"
                style={{ color: colors.text }}
              >
                {t('services.packages')}
              </h3>
              <p
                className="text-sm sm:text-base"
                style={{ color: colors.textSecondary }}
              >
                {t('services.packages.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


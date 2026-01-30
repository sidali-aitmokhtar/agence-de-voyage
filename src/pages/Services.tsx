import { useLanguage } from '../context/LanguageContext';
import { useThemeColors } from '../hooks/useThemeColors';
import ServiceImage from '../components/ServiceImage';

const Services = () => {
  const { t } = useLanguage();
  const colors = useThemeColors();

  const services = [
    {
      type: 'flight' as const,
      title: t('services.flights'),
      description: t('services.flights.desc'),
    },
    {
      type: 'hotel' as const,
      title: t('services.hotels'),
      description: t('services.hotels.desc'),
    },
    {
      type: 'package' as const,
      title: t('services.packages'),
      description: t('services.packages.desc'),
    },
    {
      type: 'tour' as const,
      title: t('services.tours'),
      description: t('services.tours.desc'),
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.background }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4"
            style={{ color: colors.text }}
          >
            {t('services.title')}
          </h1>
          <p
            className="text-lg sm:text-xl px-4"
            style={{ color: colors.textSecondary }}
          >
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 rounded-lg hover:shadow-lg transition-shadow overflow-hidden"
              style={{ backgroundColor: colors.backgroundSecondary }}
            >
              <ServiceImage type={service.type} className="mb-4 sm:mb-6" />
              <h2
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: colors.text }}
              >
                {service.title}
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: colors.textSecondary }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;


import { useLanguage } from '../context/LanguageContext';
import { useThemeColors } from '../hooks/useThemeColors';

const About = () => {
  const { t } = useLanguage();
  const colors = useThemeColors();

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.background }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4"
            style={{ color: colors.text }}
          >
            {t('about.title')}
          </h1>
          <p
            className="text-lg sm:text-xl px-4"
            style={{ color: colors.textSecondary }}
          >
            {t('about.subtitle')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-8 sm:mb-10 md:mb-12">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&h=600&fit=crop"
            alt="Travel team"
            className="w-full h-64 sm:h-80 md:h-[500px] object-cover rounded-lg mb-6 sm:mb-8 shadow-lg"
            loading="lazy"
          />
          <p
            className="text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 px-4 sm:px-0"
            style={{ color: colors.text }}
          >
            {t('about.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto px-4 sm:px-0">
          <div
            className="p-6 sm:p-8 rounded-lg"
            style={{
              backgroundColor: colors.backgroundSecondary,
              borderLeft: `4px solid ${colors.primary}`,
            }}
          >
            <h2
              className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
              style={{ color: colors.text }}
            >
              {t('about.mission')}
            </h2>
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: colors.textSecondary }}
            >
              {t('about.mission.text')}
            </p>
          </div>

          <div
            className="p-6 sm:p-8 rounded-lg"
            style={{
              backgroundColor: colors.backgroundSecondary,
              borderLeft: `4px solid ${colors.secondary}`,
            }}
          >
            <h2
              className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
              style={{ color: colors.text }}
            >
              {t('about.vision')}
            </h2>
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: colors.textSecondary }}
            >
              {t('about.vision.text')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;


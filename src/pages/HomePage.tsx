import { useLanguage } from '@/i18n/useLanguage';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { AchievementsPreview, DeveloperIntro, ExpertiseSection, FeaturedProducts, HeroSection, HomeContactSection } from '@/components/home/HomeSections';

export default function HomePage() {
  const { dict } = useLanguage();
  useDocumentMeta(dict.seo.home.title, dict.seo.home.description);

  return (
    <>
      <HeroSection />
      <DeveloperIntro />
      <FeaturedProducts />
      <ExpertiseSection />
      <AchievementsPreview />
      <HomeContactSection />
    </>
  );
}

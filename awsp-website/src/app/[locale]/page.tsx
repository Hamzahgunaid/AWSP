import './home.css';
import HeroSection  from '@/components/Home/HeroSection';
import KeyFigures   from '@/components/Home/KeyFigures';
import WhyInvest    from '@/components/Home/WhyInvest';
import PhaseTracker from '@/components/Home/PhaseTracker';
import PriorityAreas from '@/components/Home/PriorityAreas';
import WhereWeWork  from '@/components/Home/WhereWeWork';
import PartnerCards from '@/components/Home/PartnerCards';
import LatestNews   from '@/components/Home/LatestNews';
import HomeCTA      from '@/components/Home/HomeCTA';

// Home (Brief 003): nine sections in the order of the Gate 2 Home board.

// Regenerated on the first visit after 24 hours, so date-based content (the
// next milestone line) updates without a new deploy (Product Owner, PR #35 decision 3).
export const revalidate = 86400;

export default async function HomePage({
  params,
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <HeroSection   locale={locale} />
      <KeyFigures    locale={locale} />
      <WhyInvest     locale={locale} />
      <PhaseTracker  locale={locale} />
      <PriorityAreas locale={locale} />
      <WhereWeWork   locale={locale} />
      <PartnerCards  locale={locale} />
      <LatestNews    locale={locale} />
      <HomeCTA       locale={locale} />
    </>
  );
}

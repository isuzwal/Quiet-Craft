import { HeroSection } from '@/components/hero-section';
import NavBara from '@/components/navbara.view';
import { ShowCase } from '@/components/showcase';

import { Screen } from '@/components/ui/section-view';

export default function page() {
  return (
    <Screen>
      <NavBara />
      <HeroSection />
      <ShowCase />
      {/* <SiteFooter /> */}
    </Screen>
  );
}

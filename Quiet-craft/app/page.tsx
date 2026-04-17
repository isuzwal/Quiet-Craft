import { HeroSection } from '@/components/hero-section';
import NavBara from '@/components/navbara.view';
import { ShowCase } from '@/components/showcase';
import { SiteFooter } from '@/components/site-footer';

import { Screen } from '@/components/ui/section-view';

export default function page() {
  return (
    <div>
      <NavBara />
      <Screen>
        <HeroSection />
        <ShowCase />
      </Screen>
      <div className="dark:bg-neutral-900  bg-white">
        <SiteFooter />
      </div>
    </div>
  );
}

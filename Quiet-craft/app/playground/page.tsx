'use client';

import NavBara from '@/components/navbara.view';
import { HeroSection } from '@/components/ui/hero-section';
import { SearchInputBox } from '@/components/ui/search-input-box';

import React from 'react';

export default function Page() {
  return (
    <div className="w-full  ">
      <NavBara />
      {/* <HeroSection /> */}
      <SearchInputBox />
    </div>
  );
}

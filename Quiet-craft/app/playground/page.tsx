import NavBara from '@/components/navbara.view';

import React from 'react';

export default function page() {
  return (
    <div className="w-full h-screen  flex  flex-col  r">
      <NavBara />
      <div className="w-full h-screen flex justify-center items-center">
        <h1 className="text-3xl font-semibold font-sans  text-center">
          This is plaground for myself where I build UI.{' '}
        </h1>
      </div>
    </div>
  );
}

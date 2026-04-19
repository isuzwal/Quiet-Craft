'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

function NavBara() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState<boolean>(false);

  const handleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={` sm:px-4 lg:px-6 mx-auto   dark:border-neutral-700 border-neutral-300  px-1.5  sm:py-2 py-1.5  sticky top-0 w-full boder z-50    ${scrolled ? '  dark:bg-neutral-900 bg-neutral-100   ' : null}   flex justify-between `}
    >
      <div className="flex items-center  w-full    gap-1.5 justify-between">
        <div className="flex  items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5">
            <div className=" relative h-7 w-7 border-[1.5px] overflow-hidden rounded-lg border-neutral-100 dark:border-neutral-900">
              <Image
                src="/images/logo.png"
                alt="Quite-craft-logo"
                fill
                className="object-cover absolute    h-full w-full"
              />
            </div>
            <span className="text-base sm:text-xl font-semibold tracking-tight">Quiet Craft</span>
          </Link>
        </div>
        <button
          onClick={handleTheme}
          className=" px-2 py-2   cursor-pointer w-8  flex items-center justify-center"
        >
          {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
        </button>
      </div>
    </nav>
  );
}
export default NavBara;

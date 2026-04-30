'use client';
import { Menu, Star, X, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export const HeroSection = () => {
  const [open, IsOpened] = useState(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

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
    <div className="w-full bg-background">
      <div className="w-full max-w-5xl  min-h-screen  mx-auto sm:py-2 ">
        <nav
          className={`flex items-center   relative  justify-between px-3 rounded-md  py-1.5  ${scrolled ? '  dark:bg-neutral-900 bg-neutral-100  border-[1.5px]  dark:border-neutral-950  border-zinc-100  ' : null}   z-10`}
        >
          <Link href={'/'} className="flex gap-1.5 items-center">
            <div className="  flex justify-center rounded-md items-center w-5 h-5 rotate-45 border-[1.5px] dark:border-neutral-100 border-black">
              <div className=" w-2 h-2 rounded-full dark:bg-white bg-black" />
            </div>
            <span className="font-sans font-semibold  text-[16px] sm:text-xl">Velaro</span>
          </Link>
          <button
            onClick={() => IsOpened((prev) => !prev)}
            className=" sm:hidden cursor-pointer block"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          {open && (
            <div className="  absolute     top-7 py-2 w-full left-0  sm:hidden flex flex-col z-20 items-start gap-4 justify-center">
              <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
                Home
              </button>
              <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
                About
              </button>
              <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
                Serives
              </button>
            </div>
          )}
          <div className=" hidden sm:flex items-center gap-4 justify-center">
            <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100 hover:text-neutral-300 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
              Home
            </button>
            <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100 hover:text-neutral-300 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
              About
            </button>
            <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  hover:text-neutral-300 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
              Serives
            </button>
          </div>
        </nav>
        <section className=" px-1 w-full   relative py-34   flex  items-center ">
          <div className=" max-w-2xl w-full flex flex-col    justify-start py-4">
            <h1 className=" flex  w-fit items-center gap-1 text-[10px] sm:text-xs font-sans font-medium mb-1  text-neutral-900 dark:text-neutral-100  ">
              <Zap className="size-2.5 sm:size-3 dark:fill-neutral-50 dark:text-neutral-50 fill-neutral-900 text-neutral-900" />
              <span className="mt-0.5">Beyond the Possible</span>
            </h1>
            <p className=" font-sans tracking-tight leading-none font-semibold text-[24px] sm:text-4xl text-start">
              Transfrom Your Brand with Powerful PR & Communication Stragies
            </p>
            <p className=" text-[10px] sm:text-xs font-sans  text-neutral-800 dark:text-neutral-300 mt-2">
              Read to take your business to next level ? <br /> Our team is here to build digital
              stragies that drive real results.
            </p>
            <div className="py-6 mt-2  flex flex-col  md:flex-row gap-4 sm:gap-2  items-center  ">
              <button className="text-xs    font-medium font-sans flex  justify-center items-center px-4 py-1 dark:bg-white dark:border-neutral-100 rounded-md cursor-pointer bg-zinc-900 border-[0.5px] border-zinc-950 text-white dark:text-black">
                Book a call
              </button>
              <div className="  flex  justify-center sm:justify-between items-center gap-0.5 max-w-[16rem]  w-full">
                <div className="relative flex  w-20  items-center ">
                  <div className=" absolute z-30 left-0 w-7 h-7    overflow-hidden flex justify-center items-center rounded-full ">
                    <Image
                      src={'/images/isuzwal.jpeg'}
                      fill
                      loading="lazy"
                      alt="first-pic"
                      className="object-cover  border border-neutral-200 dark:border-neutral-900  shadow w-full h-full rounded-full"
                    />
                  </div>
                  <div className="w-7 h-7  overflow-hidden absolute z-20 left-6 flex justify-center items-center rounded-full ">
                    <Image
                      src={'/images/first.jpeg'}
                      fill
                      loading="lazy"
                      alt="first-pic"
                      className="object-cover border border-neutral-200 dark:border-neutral-900  shadow w-full h-full rounded-full"
                    />
                  </div>
                  <div className="w-7 h-7 absolute z-10  left-12  overflow-hidden flex justify-center items-center rounded-full ">
                    <Image
                      src={'/images/second.jpeg'}
                      fill
                      loading="lazy"
                      alt="first-pic"
                      className="object-cover   border border-neutral-200 dark:border-neutral-900   shadow w-full h-full rounded-full"
                    />
                  </div>
                </div>
                <h1 className="flex  sm:flex-1 text-xs gap-1  dark:text-neutral-100 font-sans items-center">
                  <Star className="fill-yellow-300 text-yellow-300 size-3" />
                  <span className="mt-0.5">4.8 Trust score</span>
                </h1>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

'use client';
import { Menu, MoveRight, Star, X, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, stagger, useAnimate } from 'motion/react';
export const HeroSection = () => {
  const [scope, animate] = useAnimate();
  const [open, IsOpened] = useState(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [showActions, setShowActions] = useState(false);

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

  useEffect(() => {
    const runAnimation = async () => {
      await animate(
        'p',
        { opacity: 1, filter: 'blur(0px)', y: 0 },
        { duration: 1, ease: 'easeInOut', delay: stagger(0.092) }
      );
      setShowActions(true);
    };
    runAnimation();
  }, [animate]);

  const FisrtHeading = ` Read to take your business to next level ?`;
  const SecondHeading = ` Our team is here to build digital stragies that drive real results.`;
  return (
    <div className="w-full bg-background">
      <div className="w-full max-w-5xl  min-h-screen  mx-auto  ">
        <nav
          className={`flex items-center  max-w-5xl w-full fixed    mx-auto  justify-between   py-1.5  ${scrolled ? '  dark:bg-neutral-950 bg-neutral-50  dark:border-neutral-950  border-zinc-100  ' : null}   z-20`}
        >
          <Link href={'/'} className="flex gap-1.5 items-center px-2">
            <div className="  flex justify-center rounded-md items-center w-5 h-5 rotate-45 border-[1.5px] dark:border-neutral-100 border-black">
              <div className=" w-2 h-2 rounded-full dark:bg-white bg-black" />
            </div>
            <span className="font-sans font-semibold  text-[16px] sm:text-xl">Velaro</span>
          </Link>
          <button
            onClick={() => IsOpened((prev) => !prev)}
            className=" sm:hidden cursor-pointer block px-1.5"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          {open && (
            <div className="  absolute  dark:bg-neutral-950 bg-neutral-50   top-7.5 py-2 w-full left-0  sm:hidden flex flex-col z-20 items-start gap-4 justify-center">
              <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
                SERVICES
              </button>
              <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
                PHILOSPHY
              </button>
              <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
                WORK
              </button>
              <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
                PROCESS
              </button>
            </div>
          )}
          <div className=" hidden sm:flex items-center justify-between gap-2 px-2">
            <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
              SERVICES
            </button>
            <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
              PHILOSPHY
            </button>
            <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
              WORK
            </button>
            <button className="text-xs font-sans  text-neutral-950 dark:text-neutral-100  dark:hover:text-neutral-500 hover:text-neutral-800 duration-300  ease-in-out transition-all cursor-pointer   font-medium px-5 py-1 rounded-lg ">
              PROCESS
            </button>
          </div>
        </nav>
        <section className=" px-1 w-full   relative py-28 sm:py-34   flex  items-center ">
          <div className=" max-w-2xl w-full flex flex-col    justify-start py-4">
            <motion.h1
              initial={{
                opacity: 0,
                y: 4,
                filter: 'blur(10px)',
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
              }}
              transition={{
                duration: 0.3,
                ease: 'easeIn',
              }}
              className=" flex  w-fit items-center gap-0.5 text-[10px] sm:text-xs font-sans font-medium mb-1  text-neutral-800 dark:text-neutral-200  rounded-md dark:border-neutral-800  dark:bg-zinc-900 border-neutral-200  bg-white border-[1.5px] px-2 py-0.5  "
            >
              <Zap className="size-2.5 sm:size-3 dark:fill-neutral-200 dark:text-neutral-200 fill-neutral-900 text-neutral-900" />
              <span className="">Beyond the Possible</span>
            </motion.h1>
            <motion.p
              initial={{
                opacity: 0,
                y: 8,
                filter: 'blur(10px)',
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
              }}
              transition={{
                duration: 0.5,
                delay: 0.1,
                ease: 'easeIn',
              }}
              className=" font-sans tracking-tight leading-none font-semibold text-[24px] sm:text-4xl text-start"
            >
              Transfrom Your Brand with Powerful PR & Communication Stragies
            </motion.p>
            <div
              ref={scope}
              className=" text-[10px] sm:text-xs font-sans  text-neutral-800 dark:text-neutral-300 mt-2"
            >
              {FisrtHeading.split(' ').map((word, idx) => (
                <motion.p
                  key={word + idx}
                  style={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
                  className=" inline-flex tracking-tight font-medium font-sans text-xs "
                >
                  {word}&nbsp;
                </motion.p>
              ))}
              <br />
              {SecondHeading.split(' ').map((word, idx) => (
                <motion.p
                  key={word + idx}
                  style={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
                  className=" inline-flex tracking-tight font-medium font-sans text-xs "
                >
                  {word}&nbsp;
                </motion.p>
              ))}
            </div>
            <div className="py-4  flex  gap-1.5   items-center  ">
              {showActions && (
                <>
                  <motion.button
                    initial={{
                      opacity: 0,
                      y: 10,
                      filter: 'blur(10px)',
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: 'blur(0px)',
                    }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1,
                      ease: 'easeIn',
                    }}
                    className="text-xs   group  gap-2  font-medium font-sans flex  justify-center items-center px-3 py-1 dark:bg-white dark:border-neutral-100 rounded-md cursor-pointer hover:text-neutral-200 bg-zinc-900 border-[2px] border-zinc-800 text-white  dark:hover:text-neutral-800 dark:text-black"
                  >
                    Book a call{' '}
                    <MoveRight className="size-4 duration-300 transition-all group-hover:translate-x-1 ease-in-out " />
                  </motion.button>
                  <motion.div
                    initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
                    animate={
                      showActions
                        ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                        : { opacity: 0, y: 12, filter: 'blur(8px)' }
                    }
                    transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
                    className="flex justify-center   sm:justify-between items-center gap-0.5  w-fit "
                  >
                    <div className="relative flex w-20 items-center">
                      <div className="absolute z-30 left-0 w-7 h-7 overflow-hidden flex justify-center items-center rounded-full">
                        <Image
                          src={'/images/isuzwal.jpeg'}
                          fill
                          loading="lazy"
                          alt="first-pic"
                          className="object-cover border border-neutral-200 dark:border-neutral-900 shadow w-full h-full rounded-full"
                        />
                      </div>
                      <div className="w-7 h-7 overflow-hidden absolute z-20 left-6 flex justify-center items-center rounded-full">
                        <Image
                          src={'/images/first.jpeg'}
                          fill
                          loading="lazy"
                          alt="first-pic"
                          className="object-cover border border-neutral-200 dark:border-neutral-900 shadow w-full h-full rounded-full"
                        />
                      </div>
                      <div className="w-7 h-7 absolute z-10 left-12 overflow-hidden flex justify-center items-center rounded-full">
                        <Image
                          src={'/images/second.jpeg'}
                          fill
                          loading="lazy"
                          alt="first-pic"
                          className="object-cover border border-neutral-200 dark:border-neutral-900 shadow w-full h-full rounded-full"
                        />
                      </div>
                    </div>
                    <h1 className="flex sm:flex-1 text-xs gap-1 dark:text-neutral-100 font-sans items-center">
                      <Star className="fill-yellow-300 text-yellow-300 size-3" />
                      <span className="mt-0.5">4.8 Trust score</span>
                    </h1>
                  </motion.div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

'use client';
import Link from 'next/link';
import { Sidebar, SidebarHeader, useSidebar } from './sidebar';
import { SidebarClose } from 'lucide-react';
import { ScrollArea } from './scroll-area';
import { DocsLink, Showcase } from '@/config/docs';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';

export function AppSidebar() {
  const { toggleSidebar } = useSidebar();
  const pathname = usePathname();

  return (
    <Sidebar className="dark:bg-black/95  bg-gray-100   border-transparent backdrop-blur-md w-[16rem] z-20">
      <SidebarHeader>
        <div className=" w-full">
          <div className="  flex  flex-col gap-3 justify-start items-start  px-4  py-1.5 ">
            <div className="w-full text-[14px]   justify-between items-center flex  font-sans font-semibold tracking-tighter font-inter  text-neutral-800 dark:text-neutral-200 ">
              <Link href="/">Quiet Craft</Link>
              <button
                className="cursor-pointer flex items-center justify-center w-6.5 h-6.5 rounded-md border-2 border-neutral-200 shadow-[12px] dark:border-neutral-800 dark:text-neutral-400 bg-neutral-200/50 dark:bg-neutral-800"
                onClick={toggleSidebar}
              >
                <SidebarClose className="size-4.5 dark:text-neutral-400 text-neutral-600" />
              </button>
            </div>
          </div>
        </div>
      </SidebarHeader>

      <ScrollArea className="h-full w-full  px-2 py-2 mt-1.5">
        <div>
          <Link
            href="/docs"
            className={`text-[14px] relative  gap-2 w-full inline-flex font-medium whitespace-nowrap font-sans px-3 py-1 rounded-lg transition-all duration-300
               ${pathname === '/docs' ? 'dark:bg-neutral-900  border-[1.5px]  dark:border-neutral-800 bg-slate-100 border-slate-200 text-neutral-600 dark:text-neutral-300' : 'text-neutral-900  border-transparent dark:text-neutral-300 dark:hover:bg-neutral-900/90 hover:bg-neutral-200 '}`}
          >
            {pathname === '/docs' && (
              <motion.span
                layoutId="nav-indicator"
                className="absolute  inset-0 rounded-lg   "
                transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
              />
            )}
            <span className="relative z-10">Introduction</span>
          </Link>
        </div>
        <div className="w-full  mt-4  p-2  font-semibold whitespace-nowrap  dark:text-neutral-300  text-neutral-800">
          <h1 className="text-base font-sans  font-semibold text-start ">Designs Components </h1>
          <div className="flex flex-col gap-2  mt-2 ">
            {DocsLink.map((link) => {
              const isActive = pathname === link.link;
              return (
                <Link
                  key={link.name}
                  href={link.link}
                  className={`w-full relative cursor-pointer flex justify-start items-start rounded-[9px]    text-xs font-sans px-2 py-1.5 transition-all duration-300 text-left  hover:bg-slate-100 hover:text-neutral-600 dark:hover:bg-neutral-900 dark:hover:text-neutral-400
                     ease-in-out 
                    ${
                      isActive
                        ? 'text-neutral-900 dark:text-neutral-300   px-0.5 dark:border-neutral-900  shadow-neutral-800/80  hover:bg-neutral-900 hover:text-neutral-500'
                        : 'text-neutral-700  dark:text-neutral-400 hover:text-neutral-800 border-b-transparent  dark:hover:text-neutral-200'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1.02, opacity: 1 }}
                      className="absolute w-full  inset-0 rounded-lg dark:bg-neutral-900  bg-slate-100 border-[1.5px] border-slate-200 dark:border-neutral-800"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                    />
                  )}
                  <motion.span
                    animate={{
                      scale: isActive ? 1.06 : 1,
                      transform: isActive ? 'translateX(1px) ' : 'translateX(0px)',
                    }}
                    transition={{ type: 'spring', bounce: 0.5, duration: 0.3, damping: 300 }}
                    className="relative z-10 origin-left"
                  >
                    {link.name}
                  </motion.span>
                </Link>
              );
            })}
          </div>
          <h1 className="text-base font-sans text-start mt-2  font-semibold ">Showcase</h1>
          <div className="flex flex-col gap-2  mt-2 ">
            {Showcase.map((link) => {
              const isActive = pathname === link.link;
              return (
                <Link
                  key={link.name}
                  href={link.link}
                  className={`w-full relative cursor-pointer flex justify-start items-start rounded-[9px]    text-xs font-sans px-2 py-1.5 transition-all duration-300 text-left  hover:bg-slate-100 hover:text-neutral-600 dark:hover:bg-neutral-900 dark:hover:text-neutral-400
                     ease-in-out 
                    ${
                      isActive
                        ? 'text-neutral-900 dark:text-neutral-300   px-0.5 dark:border-neutral-900  shadow-neutral-800/80  hover:bg-neutral-900 hover:text-neutral-500'
                        : 'text-neutral-700  dark:text-neutral-400 hover:text-neutral-800 border-b-transparent  dark:hover:text-neutral-200'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1.02, opacity: 1 }}
                      className="absolute w-full  inset-0 rounded-lg dark:bg-neutral-900  bg-slate-100 border-[1.5px] border-slate-200 dark:border-neutral-800"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                    />
                  )}
                  <motion.span
                    animate={{
                      scale: isActive ? 1.06 : 1,
                      transform: isActive ? 'translateX(1px) ' : 'translateX(0px)',
                    }}
                    transition={{ type: 'spring', bounce: 0.5, duration: 0.3, damping: 300 }}
                    className="relative z-10 origin-left"
                  >
                    {link.name}
                  </motion.span>
                </Link>
              );
            })}
          </div>
        </div>
      </ScrollArea>
    </Sidebar>
  );
}

'use client';
import NavBara from '@/components/navbara.view';
import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import useSound from 'use-sound';

export default function Page() {
  const [play] = useSound('/sound/mouse-click.mp3', {
    volume: 0.5,
    interrupt: true,
  });
  return (
    <div className="w-full     flex  flex-col  ">
      <NavBara />
      <div className="w-full h-screen flex justify-center items-center">
        {/* <h1 className="text-3xl  text-neutral-800 dark:text-neutral-300 font-semibold font-sans  text-center">
          This is plaground for myself where I build UI.{' '}
        </h1> */}
        <div className="max-w-md flex justify-center items-center  w-full">
          <div className="flex items-center relative overflow-hidden">
            <motion.button
              onClick={() => play()}
              initial={{
                scale: 1,
              }}
              whileTap={{
                scale: 0.97,
              }}
              transition={{
                ease: 'easeInOut',
                type: 'spring',
                stiffness: 500,
                damping: 20,
              }}
              className="font-sans gap-1 relative flex items-center cursor-pointer font-medium px-3 py-1.5 text-xs rounded-l-2xl border-l-[1.5px] border-t-[1.5px] border-b-[1.5px] 
           dark:shadow-[inset_0_3px_2px_rgba(255,255,255,0.06),inset_1px_-2px_4px_rgba(50,50,50,0.6)] dark:bg-black/90 dark:border-neutral-900
           shadow-[inset_0_3px_3px_rgba(160,163,184,0.15),inset_1px_-2px_3px_rgba(160,163,184,0.7)]
         bg-slate-100 border-slate-200 dark:text-neutral-300 text-neutral-800 overflow-visible"
            >
              <span className="relative z-10 flex items-center gap-0.5 ">
                <Plus className="size-3.5" /> Create
              </span>
            </motion.button>
            <motion.button
              onClick={() => play()}
              initial={{
                scale: 1,
              }}
              whileTap={{
                scale: 0.97,
              }}
              transition={{
                ease: 'easeInOut',
                type: 'spring',
                stiffness: 500,
                damping: 20,
              }}
              className="font-sans gap-1 relative flex items-center cursor-pointer font-medium px-3 py-1.5 text-xs rounded-r-2xl border-r-[1.5px] border-t-[1.5px] border-b-[1.5px] 
           dark:shadow-[inset_0_3px_2px_rgba(255,255,255,0.06),inset_1px_-2px_4px_rgba(50,50,50,0.6)] dark:bg-black/90 dark:border-neutral-900
           shadow-[inset_0_3px_3px_rgba(160,163,184,0.15),inset_1px_-2px_3px_rgba(160,163,184,0.7)]
         bg-slate-100 border-slate-200 dark:text-neutral-300 text-neutral-800 overflow-visible"
            >
              <span className="relative z-10 pl-2.5 dark:text-neutral-500 text-neutral-500">
                Brand Intelligence
              </span>
            </motion.button>
            <div className="absolute h-[28px] left-[36.4%] top-1/2 -translate-y-1/2 w-px bg-slate-400/60 dark:bg-neutral-700/40 z-[3]" />
          </div>
        </div>
      </div>
    </div>
  );
}

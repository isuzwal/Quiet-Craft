'use client';
import { CornerUpLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const placeholders = [
  'What are you looking for today ?',
  'Search for something interesting...',
  'Explore new ideas and inspiration...',
  'What would you like to discover ?',
  'Find something useful...',
];
export const SearchInputBox = () => {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [index, setIndex] = useState(0);

  const inputref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isFocused || value) return;
    const interval = setInterval(() => {
      setIndex((pev) => (pev + 1) % placeholders.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isFocused, value]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className=" relative flex  w-sm mx-auto py-1.5 ">
        <input
          ref={inputref}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`text-xs font-sans  w-full  font-medium text-neutral-600
              leading-normal  py-2 pr-10 pl-3 outline-0
              placeholder:text-xs placeholder:font-sans
              placeholder:text-neutral-500 rounded-[14px]
              border-[1.5px] border-neutral-200/90 bg-white
              dark:bg-neutral-900 dark:border-neutral-800`}
        />
        {!value && !isFocused && (
          <div
            className="
            absolute left-3 right-10 top-1/2
            -translate-y-1/2
            overflow-hidden pointer-events-none
          "
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block text-xs text-neutral-500 whitespace-nowrap"
              >
                {placeholders[index]}
              </motion.span>
            </AnimatePresence>
          </div>
        )}
        <button
          type="button"
          onClick={() => inputref.current?.focus()}
          className="
            absolute right-2 top-1/2
            -translate-y-1/2
            size-7 flex items-center justify-center
            rounded-lg cursor-pointer
            hover:bg-neutral-100
            dark:hover:bg-neutral-800
          "
        >
          <CornerUpLeft className="size-4 text-neutral-600 dark:text-neutral-100" />
        </button>
      </div>
    </div>
  );
};

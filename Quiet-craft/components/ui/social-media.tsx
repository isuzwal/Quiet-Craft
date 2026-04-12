'use client';
import { PlusIcon, Twitter, Github, Earth, LinkedinIcon } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';

export const SocialMedia = () => {
  const [open, setOpen] = useState(false);

  const socialItems = [
    { icon: Earth, label: 'Earth', link: 'https://uzwal.dev/', x: -45, y: -52 },
    { icon: Twitter, label: 'Twitter', link: 'https://x.com/isuzwal', x: -15.5, y: -52 },
    { icon: Github, label: 'GitHub', link: 'https://github.com/isuzwal', x: 15.5, y: -52 },
    {
      icon: LinkedinIcon,
      label: 'LinkedinIcon',
      link: 'https://www.linkedin.com/in/uzwal-gaihre-9719ba289/',
      x: 45,
      y: -52,
    },
  ];
  return (
    <div className=" relative flex justify-center items-center  h-24">
      {socialItems.map(({ icon: Icon, label, x, y, link }, i) => (
        <motion.button
          layout
          key={label}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
          animate={
            open ? { opacity: 1, x: x, y: y, scale: 0.5 } : { opacity: 0, x: 0, y: 0, scale: 0.5 }
          }
          whileHover={{
            scale: 0.6,
          }}
          transition={{
            duration: 0.3,
            ease: 'easeInOut',
            type: 'spring',
            damping: 20,
            stiffness: 300,
            delay: open ? i * 0.05 : 0,
          }}
          className="absolute   bottom-0.5 h-12 w-12 flex items-center justify-center rounded-full  border-[1.5px] border-slate-200 bg-slate-100 shadow-xs cursor-pointer
        dark:bg-neutral-950 dark:border-neutral-900/80"
        >
          <Link href={link} target="_blank">
            <Icon
              size={22}
              className="text-neutral-600 fill-neutral-600 dark:fill-neutral-300 dark:text-neutral-300"
            />
          </Link>
        </motion.button>
      ))}
      <motion.button
        onClick={() => setOpen(!open)}
        animate={{ rotate: open ? 45 : 0 }}
        transition={{
          type: 'spring',
          bounce: 0.3,
          damping: 20,
          stiffness: 300,
        }}
        className=" px-1 py-1 h-6 w-6 flex justify-center items-center  rounded-full border-[1.5px] bg-slate-100 border-slate-200
          cursor-pointer dark:bg-neutral-950  dark:border-neutral-900/80 shadow-xs"
      >
        <PlusIcon
          onClick={() => setOpen(!open)}
          size={15}
          className=" text-neutral-800/90 dark:text-neutral-300/90"
        />
      </motion.button>
    </div>
  );
};

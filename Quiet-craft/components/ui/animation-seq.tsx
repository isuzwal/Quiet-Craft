'use client';
import { useAnimate, motion, stagger } from 'motion/react';
import { useEffect } from 'react';

export const TextAnimation = () => {
  const [scope, animate] = useAnimate();
  const text = `Hi, I'm uzwal. I enjoy building things on the web.`;

  useEffect(() => {
    const animationtext = async () => {
      await animate(
        'span',
        { opacity: 1, filter: 'blur(0px)', y: 0 },
        { duration: 1, ease: 'easeInOut', delay: stagger(0.092) }
      );
    };
    animationtext();
  }, [animate]);

  return (
    <div
      ref={scope}
      className="max-w-2xl mx-auto w-full flex flex-wrap  justify-center items-center gap-y-1  px-4  text-center"
    >
      {text.split(' ').map((word, idx) => (
        <motion.span
          style={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
          className="inline-flex text-base md:text-lg  tracking-tighter font-medium  dark:text-neutral-300/90 text-neutral-800/90"
          key={word + idx}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </div>
  );
};

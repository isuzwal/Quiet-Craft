import { DocsLink, Showcase, SocialLinks } from '@/config/docs';
import Image from 'next/image';
import Link from 'next/link';

export const SiteFooter = () => {
  return (
    <div className=" max-w-6xl mx-auto   flex mt-6  px-2  w-full ">
      <div className="py-6 w-full flex justify-center items-center">
        <div className=" w-full  grid  gap-4 grid-cols-2  lg:grid-cols-4">
          <div className="">
            <Link
              href="/"
              className="text-base flex gap-0.5  items-center font-sans font-semibold  dark:text-neutral-200 text-neutral-900"
            >
              <div className=" relative h-6 w-6 border-[1.5px] overflow-hidden rounded-lg border-neutral-100 dark:border-neutral-900">
                <Image
                  src="/images/logo.png"
                  alt="Quite-craft-logo"
                  fill
                  className="object-cover absolute    h-full w-full"
                />
              </div>
              <span>Quite Craft</span>
            </Link>
            <div className="mt-1 flex-col flex gap-2">
              <Link
                href="/docs"
                className="text-xs mt-1  px-0.5 font-medium font-sans dark:text-neutral-400 dark:hover:text-neutral-300 text-neutral-600 hover:text-neutral-800 duration-300 ease-in-out transition-all"
              >
                Introduction
              </Link>
              <Link
                href="/playground"
                className="text-xs mt-1  px-0.5 font-medium font-sans dark:text-neutral-400 dark:hover:text-neutral-300 text-neutral-600 hover:text-neutral-800 duration-300 ease-in-out transition-all"
              >
                Playground
              </Link>
              <Link
                href="https://uzwal.dev/"
                className="text-xs mt-1  px-0.5 font-medium font-sans dark:text-neutral-400 dark:hover:text-neutral-300 text-neutral-600 hover:text-neutral-800 duration-300 ease-in-out transition-all"
              >
                Behind the Craft
              </Link>
            </div>
          </div>
          <div className=" ">
            <span className="text-base font-semibold font-sans dark:text-neutral-300 text-neutral-800">
              Designs Components
            </span>
            <div className=" mt-2 flex flex-col gap-2">
              {DocsLink.map((link) => (
                <Link
                  key={link.name}
                  href={link.link}
                  className="text-xs font-medium font-sans dark:text-neutral-400 dark:hover:text-neutral-300 text-neutral-600 hover:text-neutral-800 duration-300 ease-in-out transition-all"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div className=" ">
            <span className="text-base font-semibold font-sans dark:text-neutral-300 text-neutral-800">
              Showcase
            </span>
            <div className=" mt-2 flex flex-col gap-2">
              {Showcase.map((link) => (
                <Link
                  key={link.name}
                  href={link.link}
                  className="text-xs font-medium font-sans dark:text-neutral-400 dark:hover:text-neutral-300 text-neutral-600 hover:text-neutral-800 duration-300 ease-in-out transition-all"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div className=" ">
            <span className="text-base font-semibold font-sans dark:text-neutral-300 text-neutral-800">
              Contact Us
            </span>
            <div className=" mt-1.5 flex flex-col gap-2">
              <div className=" flex flex-col gap-2">
                {SocialLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.link}
                    className="text-xs font-medium  font-sans flex items-center gap-1.5 fill-neutral-700 text-neutral-600 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-300 hover:fill-neutral-950 duration-300 ease-in-out transition-all"
                  >
                    <span className="">{link.icon}</span>
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

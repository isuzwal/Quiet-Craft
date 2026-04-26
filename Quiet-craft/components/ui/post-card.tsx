import { EllipsisVertical, Paperclip, X } from 'lucide-react';
import Image from 'next/image';
export const PostCard = () => {
  return (
    <div className="w-full h-screen px-2 flex justify-center items-center max-w-7xl mx-auto">
      <div className=" p-4.5  max-w-sm w-full rounded-3xl shadow-[0_2px_4px_rgba(0,0,0,0.08)] dark:shadow-[0_1px_2px_rgba(255,255,255,0.06),0_2px_4px_rgba(0,0,0,0.6)] dark:bg-black bg-white border border-neutral-200  dark:border-neutral-950/20 ">
        <div className="flex justify-between   items-center">
          <div className="flex items-end  gap-1.5">
            <div className=" relative border-[1.5px] dark:border-neutral-900 h-7.5 w-7.5 rounded-full overflow-hidden">
              <Image
                src="/images/isuzwal.jpeg"
                alt="Profile-image"
                className="w-full h-full object-cover"
                fill
              />
            </div>
            <div className="flex flex-col ga-1">
              <p className="text-xs font-semibold font-sans leading-none text-neutral-800 dark:text-neutral-200">
                Zlata Dorbrik
              </p>
              <span className="text-[9.5px] font-sans  text-neutral-500 dark:text-neutral-400">
                @zlata.xoxo
              </span>
            </div>
          </div>
          <button className="w-6 h-6  cursor-pointer">
            <X className="size-4 text-neutral-800 dark:text-neutral-200" />
          </button>
        </div>
        <div className="  w-full mt-3.5">
          <input
            className=" w-full  placeholder:text-[11px] text-neutral-700 font-sans text-[11px]   px-2 py-2 dark:text-neutral-400 focus-visible:outline-none focus:right-0"
            placeholder="Tell others about yourselft...."
          />
          <div className="w-full  mt-2   rounded-md h-px dark:bg-neutral-800 bg-neutral-300   " />
        </div>
        <div className="flex justify-between items-center  mt-5  ">
          <div className=" flex flex-1 gap-2.5 items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17.5"
              height="17.5"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="icon icon-tabler   icons-tabler-filled icon-tabler-microphone text-neutral-500 cursor-pointer  hover:text-neutral-700 dark:hover:text-neutral-400 duration-300  ease-in-out transition-all dark:text-neutral-700"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M19 9a1 1 0 0 1 1 1a8 8 0 0 1 -6.999 7.938l-.001 2.062h3a1 1 0 0 1 0 2h-8a1 1 0 0 1 0 -2h3v-2.062a8 8 0 0 1 -7 -7.938a1 1 0 1 1 2 0a6 6 0 0 0 12 0a1 1 0 0 1 1 -1m-7 -8a4 4 0 0 1 4 4v5a4 4 0 1 1 -8 0v-5a4 4 0 0 1 4 -4" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="icon icon-tabler  icons-tabler-filled icon-tabler-video text-neutral-500 cursor-pointer  hover:text-neutral-700 dark:hover:text-neutral-400 duration-300  ease-in-out transition-all dark:text-neutral-700"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M20.117 7.625a1 1 0 0 0 -.564 .1l-4.553 2.275v4l4.553 2.275a1 1 0 0 0 1.447 -.892v-6.766a1 1 0 0 0 -.883 -.992z" />
              <path d="M5 5c-1.645 0 -3 1.355 -3 3v8c0 1.645 1.355 3 3 3h8c1.645 0 3 -1.355 3 -3v-8c0 -1.645 -1.355 -3 -3 -3z" />
            </svg>
            <Paperclip className="size-4 text-neutral-500 cursor-pointer  hover:text-neutral-700 dark:hover:text-neutral-400 duration-300  ease-in-out transition-all dark:text-neutral-700" />
            <EllipsisVertical className="size-4 text-neutral-500 cursor-pointer  hover:text-neutral-700 dark:hover:text-neutral-400 duration-300  ease-in-out transition-all dark:text-neutral-700" />
          </div>
          <button className=" flex  items-center text-xs cursor-pointer rounded-xl px-2 py-1 font-sans font-medium border-neutral-900 dark:text-neutral-900 dark:bg-white  text-neutral-200 bg-neutral-950">
            Publish
          </button>
        </div>
      </div>
    </div>
  );
};

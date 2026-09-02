'use client';
import { useRef, useState } from 'react';
import { Plus, ArrowUp, Mic, MousePointerClick } from 'lucide-react';

export const ChatBox = () => {
  const [value, setValue] = useState('');

  const textRef = useRef<HTMLTextAreaElement>(null);

  const handelInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    const element = textRef.current;
    if (element) {
      element.style.height = 'auto';
      element.style.height = `${Math.min(element.scrollHeight, 150)}px`;
    }
  };
  return (
    <div className="flex min-h-screen w-full items-center justify-center px-4">
      <div className="flex w-full max-w-2xl flex-col gap-4">
        <span className="w-full text-center font-mono text-lg font-medium leading-normal text-neutral-800 dark:text-neutral-100 sm:text-xl md:text-2xl">
          Good afternoon,Jony Dev
        </span>
        <div className="rounded-3xl border-transparent sm:border bg-transparent sm:bg-[#ececec] dark:sm:bg-neutral-800 flex flex-col gap-0.5 sm:p-0.5">
          <div className=" hidden px-4 py-1.5   sm:flex justify-between items-center">
            <span className="text-[11px] dark:text-neutral-300 text-neutral-800">
              490 Credits Remaining
            </span>
            <button className="text-[11px] group flex  items-center gap-0.5 cursor-pointer  border-transparent   px-1 hover:text-neutral-400   transition-all duration-300 rounded-md   dark:text-neutral-300 text-neutral-800 ">
              Premium
              <ArrowUp className="size-3 transition-all duration-300" />
            </button>
          </div>

          <div className="relative shadow-xs border-[1.5px]  bg-[#FAF9F6] dark:bg-neutral-900 min-h-20 sm:min-h-28 flex flex-col w-full sm:min-w-xl rounded-xl rounded-b-[20px]">
            <textarea
              value={value}
              ref={textRef}
              onChange={handelInput}
              placeholder="How I can help you today ?"
              className="font-mono px-4  pt-4 max-h-[150px] min-h-[56px] focus:outline-none dark:text-neutral-100 text-neutral-700 placeholder:text-neutral-500 resize-none bg-transparent text-sm sm:text-[14px] leading-normal w-full"
              rows={1}
            />
            <div className=" mt-auto w-full flex items-center justify-between px-3 gap-2 pb-2">
              <div className="flex  gap-2 items-center">
                <button
                  type="button"
                  className="flex  shrink-0 h-7.5 w-7.5 items-center justify-center rounded-full  text-neutral-700 dark:text-neutral-300 transition-colors dark:hover:bg-neutral-800 hover:bg-neutral-200"
                  aria-label="Add attachment"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="flex shrink-0  h-7.5 w-7.5 items-center justify-center rounded-full text-neutral-700 dark:text-neutral-300 transition-colors dark:hover:bg-neutral-800 hover:bg-neutral-200"
                  aria-label="Voice input"
                >
                  <MousePointerClick className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="flex s shrink-0 h-7.5 w-7.5 items-center justify-center rounded-full text-neutral-700 dark:text-neutral-300 transition-colors dark:hover:bg-neutral-800 hover:bg-neutral-200"
                  aria-label="Voice input"
                >
                  <Mic className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!value.trim()}
                  className="flex shrink-0 h-6 w-6 items-center  justify-center rounded-full text-white bg-black dark:bg-neutral-100 dark:text-neutral-900 transition-colors disabled:cursor-not-allowed
                     disabled:bg-neutral-200 dark:disabled:bg-neutral-700 disabled:text-neutral-500"
                  aria-label="Send message"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

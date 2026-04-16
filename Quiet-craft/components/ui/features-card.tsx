'use client';
import { ArrowRight, Check, ShieldCheck, Star } from 'lucide-react';
import React, { useState } from 'react';
import { motion } from 'motion/react';
export const FeaturesCard = () => {
  const [tabs, setTabs] = useState('Reviews');

  const tabList = [
    { label: 'Reviews', icon: <Star className="size-2.5 fill-orange-400 text-orange-300" /> },
    { label: 'Solve', icon: <Check className="size-3 text-green-400" /> },
    { label: 'Prevent', icon: <ShieldCheck className="size-2.5 text-blue-500 " /> },
  ];

  return (
    <div className="w-full   flex  flex-col  ">
      <div className="w-full h-screen flex justify-center items-center">
        <div className="max-w-xl  mx-auto w-full rounded-2xl border-[1.5px]  shadow-xs bg-white border-neutral-100  dark:bg-black dark:border-neutral-950">
          <div className="p-4  w-full flex sm:flex-row flex-col  gap-1 items-center justify-between">
            <h1 className="text-base max-w-[17rem]   w-full   text-start  font-sans font-medium text-neutral-500 dark:text-neutral-400">
              Smarter systems spot problems
              <span className="text-neutral-950 dark:text-neutral-100">-and Slove them</span>
            </h1>
            <div className="rounded-2xl border bg-neutral-200 dark:bg-neutral-900 flex items-center gap-1 px-1 py-0.5">
              {tabList.map(({ label, icon }) => (
                <button
                  key={label}
                  onClick={() => setTabs(label)}
                  className={` ${tabs === label ? 'dark:text-neutral-200 text-neutral-800' : ' dark:text-neutral-400 text-neutral-700'}
                    relative rounded-2xl gap-1 flex items-center justify-center px-2 py-1 text-[10px] font-sans font-medium cursor-pointer "
                    `}
                >
                  {tabs === label && (
                    <motion.span
                      layoutId="active-tab-pill"
                      className="absolute inset-0 rounded-2xl border shadow-xs bg-white   dark:bg-neutral-950 dark:border-neutral-900 dark:shadow-[0px_1px_3px_rgba(0,0,0,0.5)]"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-1">
                    {tabs === label && icon}
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-2 w-full">
            <motion.div className=" px-2 py-2 rounded-2xl bg-neutral-200/60  dark:bg-neutral-900/70 grid  grid-cols-1 gap-2 sm:grid-cols-2">
              {tabs === 'Reviews' && (
                <>
                  <motion.div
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
                      duration: 0.3,
                      ease: 'easeIn',
                      delay: 0.1,
                    }}
                    className=" border-[1.5px] border-neutral-300/90 dark:border-neutral-900/90 rounded-[14px] p-3"
                  >
                    <div className="  flex  flex-col gap-2  w-full">
                      <h1 className="text-[18px] font-medium text-start font-sans tracking-tight">
                        Deployment (v2.8.5) added uncached lookups
                      </h1>
                      <p className="text-xs mt-1 font-sans text-start  text-neutral-700 dark:text-neutral-300">
                        Request are overloading the database,causing latency spikes and broken
                        frontend responses.
                      </p>
                      <div className=" mt-2.5 py-2 px-1 ">
                        <div className="flex flex-wrap  max-w-[10rem] gap-2">
                          <span className=" px-2.5 py-0.5 rounded-3xl text-[10px] font-sans font-medium border-[1.5px] border-neutral-200 bg-white text-neutral-700  select-none  transition-all duration-75active:translate-y-0.5 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_1px_1px_rgba(0,0,0,0.06),0_2px_2px_rgba(0,0,0,0.06),0_4px_4px_rgba(0,0,0,0.05), 0_6px_10px_rgba(0,0,0,0.07), inset_0_1.5px_1.5px_rgba(255,255,255,1),  inset_0_-1px_2px_rgba(0,0,0,0.06), inset_1px_0_1px_rgba(255,255,255,0.6),inset_-1px_0_1px_rgba(255,255,255,0.6)] ">
                            v2.8.5
                          </span>

                          <span
                            className="font-sans text-[10px] text-white bg-green-500/70 dark:bg-green-500/30   border border-green-500/20
                      shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]  rounded-3xl font-medium  px-2 py-0.5   flex items-center justify-center   "
                          >
                            Open source
                          </span>
                          <span className=" px-2.5 py-0.5 rounded-3xl text-[10px] font-sans font-medium border-[1.5px] border-neutral-200 bg-white text-neutral-700  select-none  transition-all duration-75active:translate-y-0.5 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_1px_1px_rgba(0,0,0,0.06),0_2px_2px_rgba(0,0,0,0.06),0_4px_4px_rgba(0,0,0,0.05), 0_6px_10px_rgba(0,0,0,0.07), inset_0_1.5px_1.5px_rgba(255,255,255,1),  inset_0_-1px_2px_rgba(0,0,0,0.06), inset_1px_0_1px_rgba(255,255,255,0.6),inset_-1px_0_1px_rgba(255,255,255,0.6)] ">
                            database
                          </span>
                        </div>
                      </div>

                      <div className=" w-full mt-3">
                        <div className=" flex items-end justify-between px-1.5 py-1.5">
                          <p className="text-[12px] font-medium text-neutral-900 dark:text-neutral-300">
                            (27){' '}
                            <span className="text-xs font-sans font-medium  text-neutral-500 ">
                              spakes found
                            </span>
                          </p>
                          <button className="text-[12px] font-medium font-sans  text-neutral-900 dark:text-neutral-200 underline">
                            Read more
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  <motion.div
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
                      duration: 0.3,
                      ease: 'easeIn',
                      delay: 0.1,
                    }}
                    className="flex h-full flex-col border-[1.5px] border-neutral-300 dark:border-neutral-900 rounded-[14px]
                 bg-gradient-to-br from-neutral-950 via-neutral-900/80 to-neutral-950 dark:bg-gradient-to-br
              dark:from-neutral-950 dark:via-neutral-900/80 dark:to-neutral-950/70 shadow-xs"
                  >
                    <div className="  flex flex-col  flex-[0.8] gap-2  w-full p-3 py-4">
                      <h1 className="text-[18px] font-medium text-start text-neutral-100  font-sans tracking-tight">
                        Secure deployment
                      </h1>
                      <p className="text-xs max-w-[14rem]   mt-1 font-sans text-start  text-neutral-300 ">
                        No deploys with uncached fetches.CI must laod-test any component that pulls
                        user data on render
                      </p>
                      <div className=" flex  items-end h-full  ">
                        <p className="text-xs font-sans text-start text-neutral-400">
                          v2.8.6 securely encrypted
                        </p>
                      </div>
                    </div>
                    <div className=" w-full  flex-[0.2] border-t border-neutral-600 flex flex-col gap-2 justify-between  items-start  p-2">
                      <div className=" flex items-center  w-full  gap-2  justify-between px-1.5 py-1.5">
                        <button
                          className="text-[10px] bg-green-500/10   border border-green-500/20
                      shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-green-400  flex items-center gap-1.5 rounded-2xl px-3 py-1 font-medium 00 "
                        >
                          <Star className="size-3.5 fill-green-400" />
                          <span className=" font-sans font-medium   ">Deployed</span>
                        </button>
                        <button className="text-[10px]  px-2 py-0.5 flex items-end gap-1.2  rounded-xl bg-neutral-100 border-neutral-200 border font-medium font-sans   text-neutral-950">
                          Restart investigation <ArrowRight className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
              {tabs === 'Solve' && (
                <>
                  <motion.div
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
                      duration: 0.3,
                      ease: 'easeIn',
                      delay: 0.1,
                    }}
                    className=" border-[1.5px] border-neutral-300/90 dark:border-neutral-900/90 rounded-[14px] p-3"
                  >
                    <div className="  flex  flex-col gap-2  w-full">
                      <h1 className="text-[18px] font-medium text-start font-sans tracking-tight">
                        Root cause: missing cache layer on user lookup
                      </h1>
                      <p className="text-xs mt-1 font-sans text-start  text-neutral-700 dark:text-neutral-300">
                        Every render triggers a full DB query. Adding Redis cache with a 60s TTL
                        resolves the spike pattern.
                      </p>
                      <div className=" mt-2.5 py-2 px-1 ">
                        <div className="flex flex-wrap  max-w-[10rem] gap-2">
                          <span className=" px-2.5 py-0.5 rounded-3xl text-[10px] font-sans font-medium border-[1.5px] border-neutral-200 bg-white text-neutral-700  select-none  transition-all duration-75active:translate-y-0.5 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_1px_1px_rgba(0,0,0,0.06),0_2px_2px_rgba(0,0,0,0.06),0_4px_4px_rgba(0,0,0,0.05), 0_6px_10px_rgba(0,0,0,0.07), inset_0_1.5px_1.5px_rgba(255,255,255,1),  inset_0_-1px_2px_rgba(0,0,0,0.06), inset_1px_0_1px_rgba(255,255,255,0.6),inset_-1px_0_1px_rgba(255,255,255,0.6)] ">
                            v2.8.5
                          </span>

                          <span
                            className="font-sans text-[10px] text-white bg-green-500/70 dark:bg-green-500/30   border border-green-500/20
                      shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]  rounded-3xl font-medium  px-2 py-0.5   flex items-center justify-center   "
                          >
                            Redis
                          </span>
                          <span className=" px-2.5 py-0.5 rounded-3xl text-[10px] font-sans font-medium border-[1.5px] border-neutral-200 bg-white text-neutral-700  select-none  transition-all duration-75active:translate-y-0.5 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_1px_1px_rgba(0,0,0,0.06),0_2px_2px_rgba(0,0,0,0.06),0_4px_4px_rgba(0,0,0,0.05), 0_6px_10px_rgba(0,0,0,0.07), inset_0_1.5px_1.5px_rgba(255,255,255,1),  inset_0_-1px_2px_rgba(0,0,0,0.06), inset_1px_0_1px_rgba(255,255,255,0.6),inset_-1px_0_1px_rgba(255,255,255,0.6)] ">
                            cahce
                          </span>
                        </div>
                      </div>

                      <div className=" w-full mt-3">
                        <div className=" flex items-end justify-between px-1.5 py-1.5">
                          <p className="text-[12px] font-medium text-neutral-900 dark:text-neutral-300">
                            (27){' '}
                            <span className="text-xs font-sans font-medium  text-neutral-500 ">
                              spakes found
                            </span>
                          </p>
                          <button className="text-[12px] font-medium font-sans  text-neutral-900 dark:text-neutral-200 underline">
                            Read more
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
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
                      duration: 0.3,
                      ease: 'easeIn',
                      delay: 0.1,
                    }}
                    className="flex h-full flex-col border-[1.5px] border-neutral-300 dark:border-neutral-900 rounded-[14px]
                 bg-gradient-to-br from-neutral-950 via-neutral-900/80 to-neutral-950 dark:bg-gradient-to-br
              dark:from-neutral-950 dark:via-neutral-900/80 dark:to-neutral-950/70 shadow-xs"
                  >
                    <div className="  flex flex-col  flex-[0.8] gap-2  w-full p-3 py-4">
                      <h1 className="text-[18px] font-medium text-start text-neutral-100  font-sans tracking-tight">
                        Apply the fix
                      </h1>
                      <p className="text-xs max-w-[14rem]   mt-1 font-sans text-start  text-neutral-300 ">
                        Patch user-service to check cache before DB. Deploy to staging and run load
                        test before promoting
                      </p>
                      <div className=" flex  items-end h-full  ">
                        <p className="text-xs font-sans text-start text-neutral-400">
                          v2.8.6 patch ready to merge
                        </p>
                      </div>
                    </div>
                    <div className=" w-full  flex-[0.2] border-t border-neutral-600 flex flex-col gap-2 justify-between  items-start  p-2">
                      <div className=" flex items-center  w-full  gap-2  justify-between px-1.5 py-1.5">
                        <button
                          className="text-[10px] bg-green-500/10   border border-green-500/20
                      shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-green-400  flex items-center gap-1.5 rounded-2xl px-3 py-1 font-medium 00 "
                        >
                          <Star className="size-3.5 fill-green-400" />
                          <span className=" font-sans font-medium   ">Deployed</span>
                        </button>
                        <button className="text-[10px]  px-2 py-0.5 flex items-end gap-1.2  rounded-xl bg-neutral-100 border-neutral-200 border font-medium font-sans   text-neutral-950">
                          Restart investigation <ArrowRight className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
              {tabs === 'Prevent' && (
                <>
                  <motion.div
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
                      duration: 0.3,
                      ease: 'easeIn',
                      delay: 0.1,
                    }}
                    className=" border-[1.5px] border-neutral-300/90 dark:border-neutral-900/90 rounded-[14px] p-3"
                  >
                    <div className="  flex  flex-col gap-2  w-full">
                      <h1 className="text-[18px] font-medium text-start font-sans tracking-tight">
                        Add cache-check rule to CI pipeline
                      </h1>
                      <p className="text-xs mt-1 font-sans text-start  text-neutral-700 dark:text-neutral-300">
                        Any new component that reads user data on render must pass the cache-hit
                        rate check before merging.
                      </p>
                      <div className=" mt-2.5 py-2 px-1 ">
                        <div className="flex flex-wrap  max-w-[10rem] gap-2">
                          <span className=" px-2.5 py-0.5 rounded-3xl text-[10px] font-sans font-medium border-[1.5px] border-neutral-200 bg-white text-neutral-700  select-none  transition-all duration-75active:translate-y-0.5 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_1px_1px_rgba(0,0,0,0.06),0_2px_2px_rgba(0,0,0,0.06),0_4px_4px_rgba(0,0,0,0.05), 0_6px_10px_rgba(0,0,0,0.07), inset_0_1.5px_1.5px_rgba(255,255,255,1),  inset_0_-1px_2px_rgba(0,0,0,0.06), inset_1px_0_1px_rgba(255,255,255,0.6),inset_-1px_0_1px_rgba(255,255,255,0.6)] ">
                            v2.8.5
                          </span>

                          <span
                            className="font-sans text-[10px] text-white bg-green-500/70 dark:bg-green-500/30   border border-green-500/20
                      shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]  rounded-3xl font-medium  px-2 py-0.5   flex items-center justify-center   "
                          >
                            Cl rule
                          </span>
                          <span className=" px-2.5 py-0.5 rounded-3xl text-[10px] font-sans font-medium border-[1.5px] border-neutral-200 bg-white text-neutral-700  select-none  transition-all duration-75active:translate-y-0.5 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_1px_1px_rgba(0,0,0,0.06),0_2px_2px_rgba(0,0,0,0.06),0_4px_4px_rgba(0,0,0,0.05), 0_6px_10px_rgba(0,0,0,0.07), inset_0_1.5px_1.5px_rgba(255,255,255,1),  inset_0_-1px_2px_rgba(0,0,0,0.06), inset_1px_0_1px_rgba(255,255,255,0.6),inset_-1px_0_1px_rgba(255,255,255,0.6)] ">
                            lint
                          </span>
                        </div>
                      </div>

                      <div className=" w-full mt-3">
                        <div className=" flex items-end justify-between px-1.5 py-1.5">
                          <p className="text-[12px] font-medium text-neutral-900 dark:text-neutral-300">
                            (27){' '}
                            <span className="text-xs font-sans font-medium  text-neutral-500 ">
                              spakes found
                            </span>
                          </p>
                          <button className="text-[12px] font-medium font-sans  text-neutral-900 dark:text-neutral-200 underline">
                            Read more
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  <motion.div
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
                      duration: 0.3,
                      ease: 'easeIn',
                      delay: 0.1,
                    }}
                    className="flex h-full flex-col border-[1.5px] border-neutral-300 dark:border-neutral-900 rounded-[14px]
                 bg-gradient-to-br from-neutral-950 via-neutral-900/80 to-neutral-950 dark:bg-gradient-to-br
              dark:from-neutral-950 dark:via-neutral-900/80 dark:to-neutral-950/70 shadow-xs"
                  >
                    <div className="  flex flex-col  flex-[0.8] gap-2  w-full p-3 py-4">
                      <h1 className="text-[18px] font-medium text-start text-neutral-100  font-sans tracking-tight">
                        Prevention policy
                      </h1>
                      <p className="text-xs max-w-[14rem]   mt-1 font-sans text-start  text-neutral-300 ">
                        Block deploys without confirmed cache strategy. Automate load test for all
                        data-fetching components.
                      </p>
                      <div className=" flex  items-end h-full  ">
                        <p className="text-xs font-sans text-start text-neutral-400">
                          v2.8.6 policy enforced
                        </p>
                      </div>
                    </div>
                    <div className=" w-full  flex-[0.2] border-t border-neutral-600 flex flex-col gap-2 justify-between  items-start  p-2">
                      <div className=" flex items-center  w-full  gap-2  justify-between px-1.5 py-1.5">
                        <button
                          className="text-[10px] bg-green-500/10   border border-green-500/20
                      shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-green-400  flex items-center gap-1.5 rounded-2xl px-3 py-1 font-medium 00 "
                        >
                          <Star className="size-3.5 fill-green-400" />
                          <span className=" font-sans font-medium   ">Deployed</span>
                        </button>
                        <button className="text-[10px]  px-2 py-0.5 flex items-end gap-1.2  rounded-xl bg-neutral-100 border-neutral-200 border font-medium font-sans   text-neutral-950">
                          Restart investigation <ArrowRight className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

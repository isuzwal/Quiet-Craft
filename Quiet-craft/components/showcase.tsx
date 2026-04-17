import Image from 'next/image';
import Link from 'next/link';

export const ShowCase = () => {
  return (
    <div className="px-2   w-full  py-8 min-h-screen    ">
      <div className="flex  flex-col  justify-center items-center  py-4 ">
        <h1 className=" text-2xl sm:text-4xl   font-semibold tracking-tighter font-sans  text-neutral-900 dark:text-neutral-200 ">
          See What I&apos;ve Built
        </h1>
        <div className="flex  gap-2   flex-col  items-center ">
          <p className="text-sm  font-medium font-sans text-neutral-600 dark:text-neutral-400 tracking-tight">
            Things I&apos;ve designed and build using the modern tech.{' '}
          </p>
          <div className="flex  flex-wrap  gap-1.5 items-center">
            {BuildTech.map((tech) => (
              <button
                key={tech.name}
                className="text-xs flex items-center gap-1 dark:hover:bg-neutral-900 hover:bg-neutral-300  border-transparent hover:border-neutral-950/70 duration-300 ease-in-out transition-all font-medium dark:text-neutral-400  text-neutral-700 px-2 py-1 rounded-md"
              >
                <span className="text-neutral-950 dark:text-neutral-100">{tech.icon}</span>
                <span>{tech.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full  mt-6 grid  gap-2 grid-cols-1 sm:grid-cols-3 sm:px-1.5 ">
        <div className="flex w-full group overflow-hidden flex-col  duration-300 ease-in transition-all dark:bg-black/80 dark:border-neutral-800 bg-white/80 border border-dashed border-neutral-300 ">
          <div className="w-full h-44  group border-dashed px-2 py-2  border-b flex flex-col gap-1 p-2">
            <div className=" relative  group overflow-hidden h-full w-full">
              <Image
                src="/images/amie.png"
                alt="Amie-landing"
                fill
                className="w-full h-full object-cover  rounded-lg  "
              />
            </div>
          </div>
          <Link
            href="https://amie-note.vercel.app/"
            target="_next-page"
            className="px-2.5 py-1.5  flex flex-col gap-1 dark:group-hover:bg-neutral-900/90  group-hover:bg-neutral-200/90 duration-900  ease-in-out transition-all"
          >
            <span className="text-[10px] font-mono font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
              Build
            </span>
            <h1 className="text-lg font-bold font-sans dark:text-neutral-300/90 text-neutral-800/90">
              Amie Note
            </h1>
            <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Anime Landing Manage your meetings with your AI personal assistant - designed with a
              clean aesthetic
            </p>
            <div className="px-1  py-1 flex gap-1.5 flex-wrap">
              {['Next.js', 'Motion', 'Shadcn', 'Tailwindcss'].map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-1.5 py-0.5 rounded-md font-mono bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </Link>
        </div>
        {/*Second one  */}
        <div className="flex w-full group overflow-hidden flex-col  duration-300 ease-in transition-all dark:bg-black/80 dark:border-neutral-800 bg-white/80 border border-dashed border-neutral-300 ">
          <div className="w-full h-44  group border-dashed px-2 py-2  border-b flex flex-col gap-1 p-2">
            <div className=" relative  group overflow-hidden h-full w-full">
              <Image
                src="/images/landing.png"
                alt="Quite-craft"
                fill
                className="w-full h-full object-cover  rounded-lg  "
              />
            </div>
          </div>
          <Link
            href="https://quiet-craft.uzwal.dev/"
            target="_next-page"
            className="px-2.5 py-1.5  flex flex-col gap-1 dark:group-hover:bg-neutral-900/90  group-hover:bg-neutral-200/90 duration-900  ease-in-out transition-all"
          >
            <span className="text-[10px] font-mono font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
              Build
            </span>
            <h1 className="text-lg font-bold font-sans dark:text-neutral-300/90 text-neutral-800/90">
              Quiet Craft
            </h1>
            <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 leading-relaxed">
              A personal collection of UI experiments.Built with Next.js, Framer Motion & Tailwind.
            </p>
            <div className="px-1  py-1 flex gap-1.5 flex-wrap">
              {['Next.js', 'Motion', 'Shadcn', 'Tailwindcss'].map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-1.5 py-0.5 rounded-md font-mono bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </Link>
        </div>
        {/*Third one  */}
        <div className="flex w-full group overflow-hidden flex-col  duration-300 ease-in transition-all dark:bg-black/80 dark:border-neutral-800 bg-white/80 border border-dashed border-neutral-300 ">
          <div className="w-full h-44  group border-dashed px-2 py-2  border-b flex flex-col gap-1 p-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold font-sans text-neutral-800 dark:text-neutral-200">
                Heal<span className="text-emerald-600">vora</span>
              </span>
              <span className="text-[9px] font-sans bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-lg">
                Live
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1  border border-neutral-200 dark:border-neutral-800 rounded-lg p-1.5 bg-white dark:bg-neutral-900">
              <div className="w-6 h-6 rounded-md bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center text-[8px] font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                DR
              </div>
              <div>
                <div className="text-[10px] font-medium text-neutral-800 dark:text-neutral-200">
                  Dr. Aryan Mehta
                </div>
                <div className="text-[9px] text-neutral-500">Cardiologist · 4.9 ★</div>
              </div>
            </div>
            <div className="flex gap-1 mt-1.5">
              {[
                { t: '09:00', s: 'taken' },
                { t: '10:00', s: 'taken' },
                { t: '11:00', s: 'selected' },
                { t: '14:00', s: '' },
                { t: '15:00', s: '' },
              ].map(({ t, s }) => (
                <div
                  key={t}
                  className={`flex-1 text-center text-[9px] font-mono py-1 rounded-md border ${
                    s === 'taken'
                      ? 'border-neutral-200 dark:border-neutral-800 text-neutral-300 dark:text-neutral-700 line-through'
                      : s === 'selected'
                        ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-medium'
                        : 'border-neutral-200 dark:border-neutral-800 text-neutral-500'
                  }`}
                >
                  {t}
                </div>
              ))}
            </div>
            <div className=" mt-0.5 w-full text-[10px] font-medium text-center py-1.5 rounded-md bg-emerald-700 dark:bg-emerald-800 text-emerald-50">
              Book Appointment
            </div>
          </div>
          <div className="px-2.5 py-1.5  flex flex-col gap-1 dark:group-hover:bg-neutral-900/90 group-hover:bg-neutral-200/90 duration-900  ease-in-out transition-all">
            <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-600 uppercase tracking-widest">
              Coming Soon
            </span>
            <h1 className="text-lg font-bold font-sans dark:text-neutral-300/90 text-neutral-800/90">
              Healvora
            </h1>
            <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Hospital management system landing page with clean aesthetic UI plus animations
              intreaction
            </p>
            <div className="px-1  py-1 flex gap-1.5 flex-wrap">
              {['Next.js', 'Motion', 'Shadcn', 'Tailwindcss'].map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-1.5 py-0.5 rounded-md font-mono bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        {/*Furtrh one  */}
        <div className="flex w-full group overflow-hidden flex-col  duration-300 ease-in transition-all dark:bg-black/80 dark:border-neutral-800 bg-white/80 border border-dashed border-neutral-300 ">
          <div className="w-full h-44 bg-neutral-50 dark:bg-neutral-950 border-b border-dashed border-neutral-300 dark:border-neutral-800 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2.5 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 bg-white dark:bg-neutral-900 mx-4 w-full">
              <div className="relative w-9 h-9 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center">
                <div className="absolute w-12 h-12 rounded-full border border-neutral-200 dark:border-neutral-800 animate-ping opacity-30" />
                <span className="text-sm">🎙</span>
              </div>
              {/* Waveform bars */}
              <div className="flex items-center gap-0.5 h-5">
                {[6, 14, 20, 14, 8, 18, 10].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: h, animationDelay: `${i * 0.1}s` }}
                    className="w-0.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-pulse"
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 tracking-wide">
                  listening...
                </span>
              </div>
            </div>
          </div>

          <div className="px-2.5 py-1.5  flex flex-col gap-1 dark:group-hover:bg-neutral-900/90 group-hover:bg-neutral-200/90 duration-900  ease-in-out transition-all">
            <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-600 uppercase tracking-widest">
              Coming Soon
            </span>
            <h1 className="text-lg font-bold font-sans dark:text-neutral-300/90 text-neutral-800/90">
              Voice Card UI
            </h1>
            <p className="text-xs font-sans text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Animated card for real-time voice interactions with waveform state transitions.
            </p>
            <div className="px-1  py-1 flex gap-1.5 flex-wrap">
              {['Next.js', 'Motion', 'Shadcn', 'Tailwindcss'].map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-1.5 py-0.5 rounded-md font-mono bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface BuildProps {
  name: string;
  icon: React.ReactNode;
}
export const BuildTech: BuildProps[] = [
  {
    name: 'Next.js',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
        <g fill="none">
          <g clipPath="url(#akarIconsNextjsFill0)">
            <path
              fill="currentColor"
              d="M11.214.006c-.052.005-.216.022-.364.033c-3.408.308-6.6 2.147-8.624 4.974a11.88 11.88 0 0 0-2.118 5.243c-.096.66-.108.854-.108 1.748s.012 1.089.108 1.748c.652 4.507 3.86 8.293 8.209 9.696c.779.251 1.6.422 2.533.526c.364.04 1.936.04 2.3 0c1.611-.179 2.977-.578 4.323-1.265c.207-.105.247-.134.219-.157a211.64 211.64 0 0 1-1.955-2.62l-1.919-2.593l-2.404-3.559a342.499 342.499 0 0 0-2.422-3.556c-.009-.003-.018 1.578-.023 3.51c-.007 3.38-.01 3.516-.052 3.596a.426.426 0 0 1-.206.213c-.075.038-.14.045-.495.045H7.81l-.108-.068a.44.44 0 0 1-.157-.172l-.05-.105l.005-4.704l.007-4.706l.073-.092a.644.644 0 0 1 .174-.143c.096-.047.133-.051.54-.051c.478 0 .558.018.682.154c.035.038 1.337 2 2.895 4.362l4.734 7.172l1.9 2.878l.097-.063a12.318 12.318 0 0 0 2.465-2.163a11.947 11.947 0 0 0 2.825-6.135c.096-.66.108-.854.108-1.748s-.012-1.088-.108-1.748C23.24 5.75 20.032 1.963 15.683.56a12.6 12.6 0 0 0-2.498-.523c-.226-.024-1.776-.05-1.97-.03Zm4.913 7.26a.473.473 0 0 1 .237.276c.018.06.023 1.365.018 4.305l-.007 4.218l-.743-1.14l-.746-1.14v-3.066c0-1.983.009-3.097.023-3.151a.478.478 0 0 1 .232-.296c.097-.05.132-.054.5-.054c.347 0 .408.005.486.047Z"
            />
          </g>
          <defs>
            <clipPath id="akarIconsNextjsFill0">
              <path fill="#fff" d="M0 0h24v24H0z" />
            </clipPath>
          </defs>
        </g>
      </svg>
    ),
  },
  {
    name: 'Tailwind',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 128 128">
        <path
          fill="#38bdf8"
          d="M64.004 25.602c-17.067 0-27.73 8.53-32 25.597c6.398-8.531 13.867-11.73 22.398-9.597c4.871 1.214 8.352 4.746 12.207 8.66C72.883 56.629 80.145 64 96.004 64c17.066 0 27.73-8.531 32-25.602c-6.399 8.536-13.867 11.735-22.399 9.602c-4.87-1.215-8.347-4.746-12.207-8.66c-6.27-6.367-13.53-13.738-29.394-13.738zM32.004 64c-17.066 0-27.73 8.531-32 25.602C6.402 81.066 13.87 77.867 22.402 80c4.871 1.215 8.352 4.746 12.207 8.66c6.274 6.367 13.536 13.738 29.395 13.738c17.066 0 27.73-8.53 32-25.597c-6.399 8.531-13.867 11.73-22.399 9.597c-4.87-1.214-8.347-4.746-12.207-8.66C55.128 71.371 47.868 64 32.004 64zm0 0"
        />
      </svg>
    ),
  },
  {
    name: 'Motion',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
        <g
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          className="dark:stroke-yellow-300 stroke-yellow-400"
        >
          <path d="M12 12L4 4v16L20 4v16l-4-4" />
          <path d="m20 12l-8 8l-4-4" />
        </g>
      </svg>
    ),
  },
  {
    name: 'Shadcn',
    icon: (
      <svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
        <path
          strokeWidth="4.48"
          d="m27.76 16.56l-11.2 11.2m8.96-23.52L4.24 25.52"
          className=" stroke-3  dark:stroke-white  stroke-neutral-950"
        />
      </svg>
    ),
  },
  {
    name: 'React',
    icon: (
      <svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
        <path
          fill="#00bcd4"
          d="M16 12c7.444 0 12 2.59 12 4s-4.556 4-12 4s-12-2.59-12-4s4.556-4 12-4m0-2c-7.732 0-14 2.686-14 6s6.268 6 14 6s14-2.686 14-6s-6.268-6-14-6"
        />
        <path fill="#00bcd4" d="M16 14a2 2 0 1 0 2 2a2 2 0 0 0-2-2" />
        <path
          fill="#00bcd4"
          d="M10.458 5.507c2.017 0 5.937 3.177 9.006 8.493c3.722 6.447 3.757 11.687 2.536 12.392a.9.9 0 0 1-.457.1c-2.017 0-5.938-3.176-9.007-8.492C8.814 11.553 8.779 6.313 10 5.608a.9.9 0 0 1 .458-.1m-.001-2A2.87 2.87 0 0 0 9 3.875C6.13 5.532 6.938 12.304 10.804 19c3.284 5.69 7.72 9.493 10.74 9.493A2.87 2.87 0 0 0 23 28.124c2.87-1.656 2.062-8.428-1.804-15.124c-3.284-5.69-7.72-9.493-10.74-9.493Z"
        />
        <path
          fill="#00bcd4"
          d="M21.543 5.507a.9.9 0 0 1 .457.1c1.221.706 1.186 5.946-2.536 12.393c-3.07 5.316-6.99 8.493-9.007 8.493a.9.9 0 0 1-.457-.1C8.779 25.686 8.814 20.446 12.536 14c3.07-5.316 6.99-8.493 9.007-8.493m0-2c-3.02 0-7.455 3.804-10.74 9.493C6.939 19.696 6.13 26.468 9 28.124a2.87 2.87 0 0 0 1.457.369c3.02 0 7.455-3.804 10.74-9.493C25.061 12.304 25.87 5.532 23 3.876a2.87 2.87 0 0 0-1.457-.369"
        />
      </svg>
    ),
  },
];

interface Childprops {
  children: React.ReactNode;
}
export const Screen = ({ children }: Childprops) => {
  return (
    <div className="max-w-5xl   min-h-screen mx-auto w-full border-r border-l border-dashed  dark:bg-neutral-900/60 bg-gray-100 dark:border-neutral-800 border-neutral-300   ">
      {children}
    </div>
  );
};

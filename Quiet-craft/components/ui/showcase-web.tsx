export const LivePreview = ({ url }: { url: string }) => {
  return (
    <div className="w-full  rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-sm">
      <iframe src={url} className="w-full h-screen " style={{ border: 'none' }} />
    </div>
  );
};

export const AimeLandingPage = () => {
  return <LivePreview url="https://amie-note.vercel.app/" />;
};

export const EnopsLandingPage = () => {
  return <LivePreview url="https://enops.vercel.app/" />;
};

export const SectionPlayers = () => {
  return (
    <section className="dark relative flex flex-col h-screen max-h-screen w-full items-center justify-center bg-black">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="aspect-portrait h-screen w-full object-contain"
      >
        <source src="/minotaures-slideshow.mp4" type="video/mp4" />
      </video>
    </section>
  );
};

export const SectionPlayers = () => {
  return (
    <section className="dark relative flex flex-col h-screen max-h-screen w-full items-center justify-center bg-black">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="aspect-vertical max-h-screen max-w-full object-cover"
      >
        <source src="/minotaures-slideshow.mp4" type="video/mp4" />
      </video>
    </section>
  );
};

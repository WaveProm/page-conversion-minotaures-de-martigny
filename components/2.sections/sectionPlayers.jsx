import { CTA, CTAIcon } from "@/components/1.custom/CTA";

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
        <source src="/minotaures-slideshow-web.mp4" type="video/mp4" />
      </video>

      {/* Message + CTA conserves, poses en overlay haut-gauche — layout a definir. */}

      {/**
       <CTA className={"text-white mt-m mb-xs border-white/25 text-[16px]"}>
        Je veux commencer
        <CTAIcon src="/chevron-dots.svg" />
      </CTA>
       * 
      */}
    </section>
  );
};

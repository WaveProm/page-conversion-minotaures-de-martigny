import { CTA, CTAIcon, CTAWrap } from "../1.custom/CTA";

const Badge = ({ children }) => {
  return (
    <div className="my-4 flex w-fit py-0.5 px-4 rounded-[10px] border border-green-400/50 bg-green-400/60 text-green-400">
      <small>{children}</small>
    </div>
  );
};

export const SectionOffre = () => {
  return (
    <>
      <style>{`
        .offre-step > span {
          animation-duration: 1.5s;
          animation-timing-function: step-end;
          
        }
        .offre-step:nth-child(1) > span { animation-name: offre-ignite-1; }
        .offre-step:nth-child(2) > span { animation-name: offre-ignite-2; }
        .offre-step:nth-child(3) > span { animation-name: offre-ignite-3; }

        @keyframes offre-ignite-1 {
          0%   { opacity: 0; }
          6%   { opacity: 1; }
          12%  { opacity: 0; }
          18%  { opacity: 1; }
          100% { opacity: 1; }
        }
        @keyframes offre-ignite-2 {
          0%, 33% { opacity: 0; }
          39%     { opacity: 1; }
          45%     { opacity: 0; }
          51%     { opacity: 1; }
          100%    { opacity: 1; }
        }
        @keyframes offre-ignite-3 {
          0%, 66% { opacity: 0; }
          72%     { opacity: 1; }
          78%     { opacity: 0; }
          84%     { opacity: 1; }
          100%    { opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .offre-step > span { animation: none; opacity: 1; }
        }
      `}</style>

      <section className="bg-[#111] h-[50svh] border-t border-white/5 dark overflow-x-clip">
        <div className="flex h-full flex-col justify-center px-3">
          <h2 className="w-fit uppercase font-(family-name:--font-basement) origin-left scale-x-[1.7] scale-y-[1.4] text-white leading-[1.05] tracking-tighter">
            <span className="text-[4.58vw]">
              Nous vous <span className="text-[#ff0000]">offrons</span>
            </span>
            <br />
            <span className="text-[5.43vw] tracking-tighter">
              2 entraînements.
            </span>
          </h2>

          <div className="flex flex-row gap-1 mt-6 self-center">
            <Badge>Sans engagement</Badge>
            <Badge>Matériel prêté</Badge>
          </div>
        </div>
      </section>

      <section className="h-[50svh] dark">
        <div className="mx-auto flex h-full max-w-content flex-col justify-center px-page">
          <p className="text-[30px] font-medium leading-none">
            En profiter, c’est simple :
          </p>
          <ol className="mt-s flex flex-col gap-xs [&>li]:flex [&>li]:gap-s text-[24px]">
            <li className="offre-step flex flex-row items-center">
              <span className="font-semibold text-[30px]">#1</span>
              Réservez en 30 secondes.
            </li>
            <li className="offre-step flex flex-row items-center">
              <span className="font-semibold text-[30px]">#2</span>
              Venez les mains vides.
            </li>
            <li className="offre-step flex flex-row items-center">
              <span className="font-semibold text-[30px]">#3</span>
              Jouez.
            </li>
          </ol>
          <CTAWrap className={"my-4"}>
            <CTA variant="primary">
              Je veux mes essais offerts
              <CTAIcon src="/chevron-dots.svg" className={"h-3.5"} />
            </CTA>
            <CTA variant="secondary">
              En savoir plus
              <CTAIcon src="/chevron-dots.svg" className={"h-3.5"} />
            </CTA>
          </CTAWrap>
        </div>
      </section>
    </>
  );
};

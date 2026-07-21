import Image from "next/image";
import { CTAGroup } from "@/components/1.custom/CTA";

export const SectionBenefice = () => {
  return (
    <section className="dark">
      <div className="mx-auto max-w-content px-page py-2xl">
        <div className="grid grid-cols-1 gap-x-24 gap-y-l lg:grid-cols-2">
          <div className="flex flex-col gap-m lg:order-2 [&>p]:text-[24px] [&>p]:leading-normal [&>p]:tracking-tight">
            <h2 className="text-[48px] tracking-tighter leading-none font-semibold">
              Commence un sport exceptionnel.
            </h2>

            <p>
              Gagne en assurance grâce à un jeu où chacun brille sur le terrain
            </p>
            <p>Rejoins une équipe qui compte sur toi</p>
            <p>Deviens un stratège et un athlète</p>

            <CTAGroup variant="light" />
          </div>

          <div className="flex flex-col lg:order-1">
            <div className="relative">
              <Image
                src="/minotaures-boudet.jpg"
                alt="Un joueur des Minotaures posant batte en mains"
                width={1080}
                height={1350}
                quality={100}
                loading="lazy"
                sizes="(min-width: 64rem) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>

            <small className="text-[#333333] mt-4 text-[18px]">
              Un Minotaure frappe fort.
              <br />
            </small>
          </div>
        </div>
      </div>
    </section>
  );
};

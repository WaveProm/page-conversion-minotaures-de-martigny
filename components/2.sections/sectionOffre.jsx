import { CTAGroup } from "@/components/1.custom/CTA";

export const SectionOffre = () => {
  return (
    <section
      id="essai-offert"
      className="bg-[#111] py-12 h-fit md:h-[50svh] border-y border-white/10 dark overflow-x-clip"
    >
      <div className="flex h-full flex-col justify-center px-2">
        <h2 className="w-fit uppercase font-(family-name:--font-basement) origin-left scale-x-[1.7] scale-y-[1.4] text-white leading-[1.05] tracking-tighter">
          <span className="text-[5.50vw]">
            Nous <span className="text-[#ff0000]">t'offrons</span>
          </span>
          <br />
          <span className="text-[5.43vw] tracking-tighter">
            2 entraînements.
          </span>
        </h2>
        <div className="w-full flex justify-center max-h-fit">
          <CTAGroup variant="dark" className="mt-xl" />
        </div>
      </div>
    </section>
  );
};

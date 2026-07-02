export const SectionOffre = () => {
  return (
    <section className="bg-surface-2">
      <div className="mx-auto grid max-w-content grid-cols-12 gap-x-gutter gap-y-m px-page py-2xl">
        <div className="col-span-12 lg:col-span-6">
          <p className="text-h3">Pour vous faire découvrir notre sport,</p>
          <h2 className="text-h2 text-ink-1 lg:text-5xl mt-xs">
            Nous vous offrons 2 entraînements d’essai.
          </h2>
        </div>

        <div className="col-span-12 lg:col-start-7 lg:col-span-6">
          <p className="text-h3 text-ink-1">Pour en profiter, c’est simple :</p>
          <ol className="mt-s flex flex-col gap-xs text-body text-ink-2 [&>li]:flex [&>li]:gap-s">
            <li>
              <span className="font-medium text-ink-1">#1</span>
              Réservez en quelques secondes
            </li>
            <li>
              <span className="font-medium text-ink-1">#2</span>
              Venez vous entraîner, nous fournissons le matériel
            </li>
            <li>
              <span className="font-medium text-ink-1">#3</span>
              Jouez, profitez, rencontrez, décidez
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
};

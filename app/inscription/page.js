import { InscriptionForm } from "@/components/1.custom/inscriptionForm";
// :warn Page de test
// Route d'apercu isolee (etape 1) : le formulaire seul, cadre a une largeur mobile,
// dans une coque qui simule le futur dialog / drawer. Aucun branchement au CTA encore.
export default function Page() {
  return (
    <main className="grid min-h-screen place-items-center bg-surface-1 px-page py-2xl">
      <InscriptionForm />
    </main>
  );
}

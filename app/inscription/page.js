import { InscriptionForm } from "@/components/2.custom/inscriptionForm";
import { Form } from "radix-ui";

// Route d'apercu isolee (etape 1) : le formulaire seul, cadre a une largeur mobile,
// dans une coque qui simule le futur dialog / drawer. Aucun branchement au CTA encore.
export default function Page() {
  return (
    <main className="grid min-h-screen place-items-center bg-surface-1 px-page py-2xl">
      <InscriptionForm />
    </main>
  );
}

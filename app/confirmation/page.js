// Page de confirmation post-inscription — volontairement minimale (POC pipeline).
// Pas d'indexation : page de destination d'un formulaire, sans contenu propre.
export const metadata = {
  title: "Réservation confirmée",
  robots: { index: false },
};

export default function ConfirmationPage() {
  return (
    <main className="grid min-h-svh place-items-center bg-black text-white">
      <h1 className="text-2xl font-semibold tracking-tighter">
        Réservation confirmée.
      </h1>
    </main>
  );
}

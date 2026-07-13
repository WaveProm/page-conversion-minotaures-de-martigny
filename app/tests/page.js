// Route de test JETABLE ("/tests").
import { SectionClub } from "@/components/2.sections/sectionClub";

export default function TestsPage() {
  return (
    <main className="w-full">
      {/* Cale jetable : simule le contenu qui précédera la section sur la vraie
          page, pour pouvoir tester l'animation au scroll. */}
      <div aria-hidden="true" className="h-[100vh] bg-[#f5f5f5]" />
      <SectionClub />
    </main>
  );
}

// Telephone suisse : masque et controle, sans lib (perimetre POC : numeros CH uniquement).
// Partage entre la vue (masque + blur) et l'action serveur (garde) : une seule source de verite.

// "+41 79 657 61 60" / "0041 79…" / "079 657 61 60" → "0796576160"
function nationalDigits(raw) {
  let digits = String(raw).replace(/\D/g, "");
  if (digits.startsWith("0041")) digits = `0${digits.slice(4)}`;
  else if (digits.startsWith("41") && digits.length >= 11)
    digits = `0${digits.slice(2)}`;
  // 9 chiffres sans 0 initial = numero national ampute de son prefixe
  // (autofill iOS peut inserer un contact "+41 …" sans le +41) : on remet le 0.
  // Sans risque pour la frappe manuelle : un numero national tape commence par 0.
  else if (digits.length === 9 && !digits.startsWith("0"))
    digits = `0${digits}`;
  return digits;
}

// Masque progressif : "0796576" → "079 657 6"
export function formatSwissPhone(raw) {
  const digits = nationalDigits(raw).slice(0, 10);
  return [
    digits.slice(0, 3),
    digits.slice(3, 6),
    digits.slice(6, 8),
    digits.slice(8, 10),
  ]
    .filter(Boolean)
    .join(" ");
}

// Controle + normalisation E.164 : { ok: true, value: "+41796576160" } | { ok: false }
export function normalizeSwissPhone(raw) {
  const digits = nationalDigits(raw);
  if (!/^0[2-9]\d{8}$/.test(digits)) return { ok: false };
  return { ok: true, value: `+41${digits.slice(1)}` };
}

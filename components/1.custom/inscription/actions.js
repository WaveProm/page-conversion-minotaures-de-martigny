"use server";

import { normalizeSwissPhone } from "./telephone";

// Webhook Apps Script (Sheet + MailApp). URL + secret dans .env.local :
//   INSCRIPTION_WEBHOOK_URL, INSCRIPTION_WEBHOOK_SECRET
// Absent (dev local sans .env) => on log le lead au lieu d'envoyer.
const WEBHOOK_URL = process.env.INSCRIPTION_WEBHOOK_URL ?? null;
const WEBHOOK_SECRET = process.env.INSCRIPTION_WEBHOOK_SECRET ?? "";

export async function submitRegistration(_previousState, formData) {
  // 1) Lire puis controler (early fail : un refus est un retour, pas une exception).
  //    `values` repart vers la vue : React 19 vide les champs non controles apres
  //    l'action, la vue les re-remplit via defaultValue.
  const values = {
    category: String(formData.get("category") ?? ""),
    firstName: String(formData.get("firstName") ?? "").trim(),
    lastName: String(formData.get("lastName") ?? "").trim(),
    phone: String(formData.get("phone") ?? ""),
  };

  if (
    !values.category ||
    !values.firstName ||
    !values.lastName ||
    !values.phone
  )
    return { error: "Merci de remplir tous les champs.", values };

  const phone = normalizeSwissPhone(values.phone);
  if (!phone.ok)
    return {
      error: "Ce numéro suisse n'est pas valide (ex. 079 123 45 67).",
      values,
    };

  const lead = { ...values, phone: phone.value };

  // 2) Envoyer — l'etape d'envoi a SON try/catch (echafaudage POC : on localise
  //    la casse etape par etape ; degage en prod).
  if (WEBHOOK_URL) {
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Le secret voyage dans le corps : Apps Script n'expose pas les headers
        // custom de facon fiable. Le script rejette si le secret ne correspond pas.
        body: JSON.stringify({ ...lead, secret: WEBHOOK_SECRET }),
      });
      if (!response.ok) throw new Error(`webhook HTTP ${response.status}`);
      // Apps Script renvoie 200 meme sur refus logique => on lit le corps.
      const result = await response.json();
      if (!result.ok) throw new Error(`webhook refus : ${result.error ?? "?"}`);
    } catch (error) {
      console.error("[inscription] envoi webhook KO :", error);
      return {
        error:
          "L'envoi a échoué. Réessayez, ou écrivez à president@minotaures.ch.",
        values,
      };
    }
  } else {
    console.log("[inscription] lead recu (webhook non branche) :", lead);
  }

  // Succes : on rend la main au CLIENT (au lieu d'un redirect serveur) pour qu'il
  // affiche le 100% de la barre, tienne un instant, PUIS navigue vers /confirmation.
  return { ok: true };
}

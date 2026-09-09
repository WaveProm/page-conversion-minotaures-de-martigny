"use server";

import { normalizeSwissPhone } from "./telephone";

const WEBHOOK_URL = process.env.INSCRIPTION_WEBHOOK_URL ?? null;
const WEBHOOK_SECRET = process.env.INSCRIPTION_WEBHOOK_SECRET ?? "";

export async function submitRegistration(_previousState, formData) {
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

  if (WEBHOOK_URL) {
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, secret: WEBHOOK_SECRET }),
      });
      if (!response.ok) throw new Error(`webhook HTTP ${response.status}`);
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

  return { ok: true };
}

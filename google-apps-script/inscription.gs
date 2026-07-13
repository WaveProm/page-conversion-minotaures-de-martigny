/**
 * Minotaures — reception d'une demande d'essais offerts.
 *
 * Recoit le formulaire du site (POST JSON), envoie un email de notification,
 * et (optionnel) ajoute une ligne dans un Google Sheet. L'email part depuis le
 * compte Google qui possede ce script (= "ta propre adresse").
 *
 * INSTALLATION (une seule fois) :
 *  1. https://script.google.com  ->  Nouveau projet. Colle TOUT ce fichier dans "Code.gs".
 *  2. Regle les reglages ci-dessous (RECIPIENT + SECRET au minimum).
 *  3. Deployer -> Nouveau deploiement -> "Application web" :
 *       - "Executer en tant que" : Moi.
 *       - "Qui a acces"          : Tout le monde  (PAS "dans waveprom.com" : vraiment public).
 *     Copie l'URL en /exec (format public : script.google.com/macros/s/.../exec).
 *  4. .env.local du site :
 *       INSCRIPTION_WEBHOOK_URL=<l'URL /exec>
 *       INSCRIPTION_WEBHOOK_SECRET=<le meme texte que SECRET>
 *     puis RELANCE le serveur du site.
 *
 * A chaque modif : RE-deployer (Gerer les deploiements -> crayon -> Nouvelle version).
 */

// -- Reglages --------------------------------------------------------------
const RECIPIENT = "exemple@domaine.ch"; // ou arrive la demande (pour tester : ta propre adresse).
const SECRET = "colle-ici-le-meme-texte-que-dans-.env.local";
const SHEET_ID = ""; // (optionnel) id du Google Sheet ; "" pour ne pas remplir de tableau.
// --------------------------------------------------------------------------

const CATEGORIES = {
  junior: "Junior (9-15 ans)",
  adult: "Adulte",
  leisure: "Sport détente",
};

// Objet FIXE : anchor stable, filtrable (regle "ne jamais mettre en spam"), reconnaissable.
const SUBJECT_PREFIX = "[Essais Minotaures]";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (SECRET && data.secret !== SECRET) {
      return json({ ok: false, error: "secret invalide" });
    }

    const pourQui = CATEGORIES[data.category] || data.category || "-";
    const nom =
      [data.firstName, data.lastName].filter(Boolean).join(" ") || "-";
    const tel = data.phone || "";
    const telAffiche = formatTel(tel);

    MailApp.sendEmail({
      to: RECIPIENT,
      name: "Site Minotaures",
      replyTo: RECIPIENT,
      subject: SUBJECT_PREFIX + " " + nom,
      // Corps texte (repli) ...
      body:
        "Nouvelle demande d'essais offerts :\n\n" +
        "Équipe    : " +
        pourQui +
        "\n" +
        "Prénom    : " +
        (data.firstName || "-") +
        "\n" +
        "Nom       : " +
        (data.lastName || "-") +
        "\n" +
        "Téléphone : " +
        telAffiche +
        "\n",
      // ... et corps HTML : le telephone devient un lien cliquable (tel:).
      htmlBody:
        "<p>Nouvelle demande d'essais offerts :</p>" +
        "<p>" +
        "<b>Équipe</b> : " +
        pourQui +
        "<br>" +
        "<b>Prénom</b> : " +
        (data.firstName || "-") +
        "<br>" +
        "<b>Nom</b> : " +
        (data.lastName || "-") +
        "<br>" +
        '<b>Téléphone</b> : <a href="tel:' +
        tel +
        '">' +
        telAffiche +
        "</a>" +
        "</p>",
    });

    if (SHEET_ID) {
      const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
      sheet.appendRow([
        new Date(),
        pourQui,
        data.firstName,
        data.lastName,
        data.phone,
      ]);
    }

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

// "+41796576160" -> "+41 79 657 61 60" (affichage) ; laisse tel quel si format inattendu.
function formatTel(e164) {
  const m = String(e164 || "").match(/^\+41(\d{2})(\d{3})(\d{2})(\d{2})$/);
  return m ? "+41 " + m[1] + " " + m[2] + " " + m[3] + " " + m[4] : e164 || "-";
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

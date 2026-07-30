// Lien Google Maps universel. iOS et Android reconnaissent le domaine
// google.com/maps et ouvrent l'application Maps si elle est installee ; sinon le
// lien s'ouvre dans le navigateur. Aucun schema propre a la plateforme
// (comgooglemaps://, geo:) : ils echouent des que l'application est absente.
export const googleMapsUrl = (address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

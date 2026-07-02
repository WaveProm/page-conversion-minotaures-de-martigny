// Lieux d'entrainement du club — donnee stable, source unique partagee (horaires,
// footer, futures pages). Cle par lieu ; adresse structuree pour que chaque
// consommateur la formate a sa main (footer : complete ; horaires : rue + ville).
export const ADRESSES = {
  octodure: {
    name: "Stade d’Octodure",
    street: "Rue du Levant 97",
    postalCode: "1920",
    city: "Martigny",
    maps: "https://www.google.com/maps/search/?api=1&query=Stade%20d%27Octodure%2C%20Rue%20du%20Levant%2097%2C%20Martigny",
  },
  fitnessCbm: {
    name: "Fitness CBM",
    street: "Rue du Châble-Bet 22",
    postalCode: "1920",
    city: "Martigny",
    maps: "https://www.google.com/maps/search/?api=1&query=Fitness%20CBM%2C%20Rue%20du%20Ch%C3%A2ble-Bet%2022%2C%20Martigny",
  },
  ecoleCultureGenerale: {
    name: "École de Culture Générale",
    street: "Rue des Bonnes-Luites 8",
    postalCode: "1920",
    city: "Martigny",
    maps: "https://www.google.com/maps/search/?api=1&query=%C3%89cole%20de%20Culture%20G%C3%A9n%C3%A9rale%2C%20Rue%20des%20Bonnes-Luites%208%2C%20Martigny",
  },
};

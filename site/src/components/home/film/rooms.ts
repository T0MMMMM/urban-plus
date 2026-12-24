/** Les pièces nommées sur le plan. `from` et `to` : leurs murs, en mètres. Le trait de chaque pièce va d'un mur à l'autre. */
export const ROOMS: { name: string; side: "above" | "below"; from: number; to: number }[] = [
  { name: "Chambre", side: "above", from: -4.6, to: -1.83 },
  { name: "Séjour et cuisine", side: "above", from: -1.83, to: 2.6 },
  { name: "Salle de bain", side: "above", from: 2.6, to: 4.6 },
  { name: "Terrasse", side: "below", from: -4.6, to: 0.64 },
  { name: "Pergola", side: "below", from: 0.64, to: 4.6 },
];

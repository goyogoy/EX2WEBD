import utilisateursData from "../data.json";

interface Stats {
  totalVentes: number;
  totalDepense: number;
  benefice: number;
  nombreClients: number;
  nombreCommandes: number;
  nombreProduits: number;
  produitPlusVendu: { nom: string; quantite: number };
  heureMoyenneCommande: string;
  moyenneEurosParCommande: number;
  meilleurePromo: string;
}

export function getStat(element: HTMLElement, cle: keyof Stats) {
  const stats = utilisateursData.statistiques as Stats;
  const valeur = stats[cle];

  if (cle === 'totalVentes' || cle === 'benefice' || cle === 'moyenneEurosParCommande') {
    element.innerHTML = `${valeur} €`;
  } else if (typeof valeur === 'object') {
    element.innerHTML = `${valeur.nom} (${valeur.quantite})`;
  } else {
    element.innerHTML = valeur.toString();
  }
}

export function renderPaiements(element: HTMLElement) {
  const paiements = utilisateursData.repartitionPaiements;
  element.innerHTML = paiements.map(p => `
    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
      <span>${p.type}</span>
      <strong>${p.pourcentage}%</strong>
    </div>
  `).join('');
}
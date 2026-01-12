import utilisateursData from "../data.json";

interface Produit {
  id: number;
  nom: string;
  prix: number;
  actif: boolean;
}

export function renderProduit(element: HTMLElement, produitId: number) {
  const produits = utilisateursData.produits as Produit[];
  const p = produits.find(prod => prod.id === produitId);

  if (!p) {
    element.innerHTML = "Produit inconnu";
    return;
  }

  element.className = "produit-row";
  element.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #eee;">
      <div>
        <strong>${p.nom}</strong>
        <span style="margin-left: 10px; color: #666;">${p.prix.toFixed(2)} €</span>
      </div>
      <div>
        <span class="badge ${p.actif ? 'bg-green' : 'bg-red'}">
          ${p.actif ? 'Actif' : 'Inactif'}
        </span>
        <button onclick="console.log('Editer ${p.id}')" style="margin-left: 10px;">Editer</button>
      </div>
    </div>
  `;
}
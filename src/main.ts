import './style.css'
import { getUser } from './counter.ts'
import { getStat, renderPaiements } from './stat.ts'
import { renderProduit } from './produits.ts'
import { renderTopClients } from './classement.ts'
import utilisateursData from "../data.json";

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div id="app">
  <h1>Liste des Utilisateurs</h1>
<div id="user-list"></div> </div>

<div>
    <h1>Dashboard BDE - Statistiques Avancées</h1>
    
    <div class="stats-grid">
      <div class="card">
        <h3>Ventes Totales</h3>
        <p id="stat-ventes"></p>
      </div>
      <div class="card">
        <h3>Panier Moyen</h3>
        <p id="stat-panier"></p>
      </div>
      <div class="card">
        <h3>Meilleure Promo</h3>
        <p id="stat-promo"></p>
      </div>
      <div class="card">
        <h3>Heure de pointe</h3>
        <p id="stat-heure"></p>
      </div>
    </div>

    <div class="card" style="margin-top: 20px; max-width: 400px;">
      <h3>Répartition des Paiements</h3>
      <div id="list-paiements"></div>
    </div>
  </div>

  <div class="container">
    <div class="grid-2">
      <section class="card">
        <h2>Gestion des Produits</h2>
        <div id="liste-produits"></div>
      </section>

      <section>
        <div class="card">
          <h2>Top Clients (Commandes)</h2>
          <div id="top-commandes"></div>
        </div>
        <div class="card" style="margin-top: 20px;">
          <h2>Top Clients (Produits achetés)</h2>
          <div id="top-produits"></div>
        </div>
      </section>
    </div>
  </div>
`

const listContainer = document.querySelector<HTMLElement>('#user-list')!;

for (let i = 1; i <= 10; i++) {
  const item = document.createElement('div');
  listContainer.appendChild(item);
  getUser(item, i);
}

getStat(document.querySelector<HTMLElement>('#stat-ventes')!, 'totalVentes');
getStat(document.querySelector<HTMLElement>('#stat-panier')!, 'moyenneEurosParCommande');
getStat(document.querySelector<HTMLElement>('#stat-promo')!, 'meilleurePromo');
getStat(document.querySelector<HTMLElement>('#stat-heure')!, 'heureMoyenneCommande');

renderPaiements(document.querySelector<HTMLElement>('#list-paiements')!);

const prodContainer = document.querySelector<HTMLElement>('#liste-produits')!;
utilisateursData.produits.forEach(p => {
  const div = document.createElement('div');
  prodContainer.appendChild(div);
  renderProduit(div, p.id);
});

renderTopClients(document.querySelector<HTMLElement>('#top-commandes')!, 'parCommandes');
renderTopClients(document.querySelector<HTMLElement>('#top-produits')!, 'parProduits');
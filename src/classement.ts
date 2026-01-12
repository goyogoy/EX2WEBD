import utilisateursData from "../data.json";

export function renderTopClients(element: HTMLElement, type: 'parCommandes' | 'parProduits') {
  const top = utilisateursData.topClients[type];
  
  element.innerHTML = `
    <ul style="list-style: none; padding: 0;">
      ${top.map((c: any, index: number) => `
        <li style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">
          <span style="font-weight: bold; color: #3b82f6;">#${index + 1}</span> 
          ${c.nom} 
          <span style="float: right; color: #666;">
            ${type === 'parCommandes' ? c.nombreCommandes + ' cmd' : c.nombreProduits + ' pdts'}
          </span>
        </li>
      `).join('')}
    </ul>
  `;
}
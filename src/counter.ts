import utilisateursData from "../data.json";

interface Utilisateur {
  id: number;
  nomComplet: string;
}

export function getUser(
  element: HTMLElement,
  userId: number
) {
  const utilisateurs = utilisateursData.utilisateurs as Utilisateur[];

  const utilisateur = utilisateurs.find(u => u.id === userId);

  if (!utilisateur) {
    element.innerHTML = "Utilisateur introuvable";
    return;
  }

  element.innerHTML = utilisateur.nomComplet;
}
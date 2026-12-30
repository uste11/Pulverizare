/* Cele 4 personaje. La „text” poți adăuga o replică sau o descriere;
   cât timp e gol, nu apare nimic pe site. */
window.PERSONAJE = [
  {
    oras: `Lyon`,
    rol: `Responsabil cu asigurarea calității în subcontracte delocalizate (M)`,
    text: ``,
    lon: 4.84, lat: 45.76, ora: `Europe/Paris`, eticheta: `stanga`
  },
  {
    oras: `Dakar`,
    rol: `Supraveghetor de sală într-un call-center (M)`,
    text: ``,
    lon: -17.45, lat: 14.7, ora: `Africa/Dakar`, eticheta: `dreapta`
  },
  {
    oras: `Shanghai`,
    rol: `Operator de producție (F)`,
    text: ``,
    lon: 121.47, lat: 31.23, ora: `Asia/Shanghai`, eticheta: `stanga`
  },
  {
    oras: `București`,
    rol: `Inginer de studii și dezvoltare (F)`,
    text: ``,
    lon: 26.1, lat: 44.43, ora: `Europe/Bucharest`, eticheta: `dreapta`
  }
];

/* Echipa spectacolului: un pin separat, la Sibiu (nu apare pe afiș și nici jos, printre personaje).
   Fiecare rând din „text” e „Rol: Nume”. Un rând gol lasă un mic spațiu. */
window.ECHIPA = {
  oras: `Sibiu`,
  rol: `Echipa`,
  text: `
Coordonare artistică și concept: Codruța Presecan
Asistent coordonare artistică și concept: Ștefan Tunsoiu
Text: Alexandra Badea
Scenografia: Flavius Dubleșu
Aranjament muzical & video: Iustin Borbely
Light design: Dorin Părău
Manager de proiect: Luminița Bîrsan
Asistent producție: Ana Melzer

Distribuția: Sorana Maria Ilie, Ionuț Arin, Iuliana Dogaru, Alexandru Mutu
`,
  lon: 24.13, lat: 45.8, ora: `Europe/Bucharest`, eticheta: `jos`
};

const precedent = 3;
let tirage;

do {
  tirage = Math.floor(Math.random() * 5) + 1;
  console.log("Tiré :", tirage);
} while (tirage === precedent);

console.log("Monture affichée :", tirage);
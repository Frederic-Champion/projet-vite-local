export function Brouillon2() {
  const verres = [
    { ref: "V1", prix: 120 },
    { ref: "V2", prix: 80 },
  ];

  const TVA = 1.2;

  // [ { ref: 'V1', prixTTC: 144 }, { ref: 'V2', prixTTC: 96 } ]

  const etiquettes = verres.map((v) => ({ ref: v.ref, prixTTC: v.prix * TVA }));
  console.log(etiquettes);

  return <div>Brouillon</div>;
}

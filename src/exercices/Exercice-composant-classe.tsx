import React, { useEffect, useState } from "react";

/* Cette page se compose de plusieurs exercice de transposition.
De l'ancien React vers le React moderne et inverssement.
*/

interface BadgeStockProps {
  quantite: number;
}

class BadgeStockClass extends React.Component<BadgeStockProps> {
  render() {
    const { quantite } = this.props;
    const enRupture = quantite === 0;
    return <span>{enRupture ? "Rupture" : `${quantite} en stock`}</span>;
  }
}

function BadgeStock({ quantite }: BadgeStockProps) {
  const enRupture = quantite === 0;
  return <span>{enRupture ? "Rupture" : `${quantite} en stock`}</span>;
}

/*   ---------------------------------------------   */

interface PanierState {
  quantite: number;
  monture: string;
}

class PanierClass extends React.Component<Record<string, never>, PanierState> {
  state = { quantite: 1, monture: "Ray-Ban" };

  render() {
    return (
      <div>
        <p>
          {this.state.quantite} × {this.state.monture}
        </p>
        <button onClick={() => this.setState({ quantite: this.state.quantite + 1 })}>Ajouter</button>
        <button onClick={() => this.setState({ monture: "Oakley" })}>Changer de monture</button>
      </div>
    );
  }
}

function Panier() {
  const [panier, setPanier] = useState<PanierState>({ quantite: 1, monture: "Ray-Ban" });
  return (
    <div>
      <p>
        {panier.quantite} x {panier.monture}
      </p>
      <button onClick={() => setPanier((prev) => ({ ...prev, quantite: prev.quantite + 1 }))}>Ajouter</button>
      <button onClick={() => setPanier((prev) => ({ ...prev, monture: "Oakley" }))}>Changer de monture</button>
    </div>
  );
}

/*   ---------------------------------------------   */

interface FicheClientState {
  nom: string;
  estFavori: boolean;
}

class FicheClientClass extends React.Component<Record<string, never>, FicheClientState> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = { nom: "Martin", estFavori: false };
    this.basculerFavori = this.basculerFavori.bind(this);
  }

  basculerFavori() {
    this.setState((prev) => ({ estFavori: !prev.estFavori }));
  }

  render() {
    return (
      <div>
        <p>
          {this.state.nom} {this.state.estFavori && "★"}
        </p>
        <button onClick={this.basculerFavori}>Favori</button>
      </div>
    );
  }
}

function FicheClient() {
  const [fiche, setFiche] = useState({ nom: "Martin", estFavori: false });

  function basculerFavori() {
    setFiche((prev) => ({ ...prev, estFavori: !prev.estFavori }));
  }
  return (
    <div>
      <p>
        {fiche.nom} {fiche.estFavori && "★"}
      </p>
      <button onClick={basculerFavori}>Favori</button>
    </div>
  );
}

/*   ---------------------------------------------   */

interface CarteMontureProps {
  marque: string;
  prix: number;
}

function CarteMonture({ marque, prix }: CarteMontureProps) {
  const [carte, setCarte] = useState({ quantite: 0, estFavori: false });

  function ajouter() {
    setCarte((prev) => ({ ...prev, quantite: prev.quantite + 1 }));
  }

  function basculerFavori() {
    setCarte((prev) => ({ ...prev, estFavori: !prev.estFavori }));
  }

  return (
    <div>
      <p>
        {marque} — {prix} € {carte.estFavori && "★"}
      </p>
      <p>Total : {carte.quantite * prix} €</p>
      <button onClick={ajouter}>Ajouter ({carte.quantite})</button>
      <button onClick={basculerFavori}>Favori</button>
    </div>
  );
}

interface CarteMontureState {
  quantite: number;
  estFavori: boolean;
}

class CarteMontureClass extends React.Component<CarteMontureProps, CarteMontureState> {
  constructor(props: CarteMontureProps) {
    super(props);
    this.state = { quantite: 0, estFavori: false };
  }

  ajouter = () => {
    this.setState((prev) => ({ quantite: prev.quantite + 1 }));
  };
  basculerFavori = () => {
    this.setState((prev) => ({ estFavori: !prev.estFavori }));
  };

  render(): React.ReactNode {
    return (
      <div>
        <p>
          {this.props.marque} — {this.props.prix} € {this.state.estFavori && "★"}
        </p>
        <p>Total : {this.state.quantite * this.props.prix} €</p>
        <button onClick={this.ajouter}>Ajouter ({this.state.quantite})</button>
        <button onClick={this.basculerFavori}>Favori</button>
      </div>
    );
  }
}

/*   ---------------------------------------------   */

class LargeurFenetreClass extends React.Component<Record<string, never>, { largeur: number }> {
  state = { largeur: window.innerWidth };

  mettreAJour = () => {
    this.setState({ largeur: window.innerWidth });
  };

  componentDidMount() {
    window.addEventListener("resize", this.mettreAJour);
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.mettreAJour);
  }

  render() {
    return <p>Largeur : {this.state.largeur} px</p>;
  }
}

function LargeurFenetre() {
  const tailleEcran = window.innerWidth;
  const [largeur, setLargeur] = useState(tailleEcran);

  function mettreAjour() {
    setLargeur(window.innerWidth);
  }

  useEffect(() => {
    window.addEventListener("resize", mettreAjour);
    return () => window.removeEventListener("resize", mettreAjour);
  }, []);
  return <div>Largeur : {largeur} px</div>;
}

/*   ---------------------------------------------   */

interface TitrePageProps {
  nom: string;
}

class TitrePageClass extends React.Component<TitrePageProps> {
  componentDidMount() {
    document.title = `Fiche de ${this.props.nom}`;
  }

  componentDidUpdate(prevProps: TitrePageProps) {
    if (prevProps.nom !== this.props.nom) {
      document.title = `Fiche de ${this.props.nom}`;
    }
  }

  render() {
    return <h2>{this.props.nom}</h2>;
  }
}

function TitrePage({nom}: TitrePageProps) {
useEffect(() => {
  document.title = `Fiche de ${nom}`
}, [nom])
  return <h2>{nom}</h2>
}

export function ExerciceComposantClasse() {
  return (
    <div>
      <BadgeStockClass quantite={0} />
      <div className="my-2">
        <p className="w-fit border-b">Exercice de conversion :</p>
      </div>
      <BadgeStock quantite={4} />
      <div className="my-8 flex items-center gap-6">
        <hr className="grow" />
        <p>Séparation d'exercice</p>
        <hr className="grow" />
      </div>
      <PanierClass />
      <div className="my-2">
        <p className="w-fit border-b">Exercice de conversion :</p>
      </div>{" "}
      <Panier />
      <div className="my-8 flex items-center gap-6">
        <hr className="grow" />
        <p>Séparation d'exercice</p>
        <hr className="grow" />
      </div>
      <div className="my-2">
        <FicheClientClass />
        <p className="w-fit border-b">Exercice de conversion :</p>
        <FicheClient />
      </div>
      <div className="my-8 flex items-center gap-6">
        <hr className="grow" />
        <p>Séparation d'exercice</p>
        <hr className="grow" />
      </div>
      <CarteMonture marque="RayBan" prix={100} />
      <p className="w-fit border-b">Exercice de conversion :</p>
      <CarteMontureClass marque="Persol" prix={120} />
      <div className="my-8 flex items-center gap-6">
        <hr className="grow" />
        <p>Séparation d'exercice</p>
        <hr className="grow" />
      </div>
      <LargeurFenetreClass />
      <p className="w-fit border-b">Exercice de conversion :</p>
      <LargeurFenetre />
      <div className="my-8 flex items-center gap-6">
        <hr className="grow" />
        <p>Séparation d'exercice</p>
        <hr className="grow" />
      </div>
      <TitrePageClass nom="Class"/>
      <p className="w-fit border-b">Exercice de conversion :</p>
      <TitrePage nom="Function" />
    </div>
  );
}

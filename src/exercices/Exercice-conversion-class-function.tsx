import React, { useEffect, useState } from "react";

interface ChronoRdvProps {
  client: string;
}

function ChronoRdv({ client }: ChronoRdvProps) {
  const [chrono, setChrono] = useState({ secondes: 0, enPause: false });

  // effet 1 : au montage, un intervalle (nettoyé au démontage)
  useEffect(() => {
    const intervalle = setInterval(() => {
      setChrono((prev) => (prev.enPause ? prev : { ...prev, secondes: prev.secondes + 1 }));
    }, 1000);
    return () => clearInterval(intervalle);
  }, []);

  // effet 2 : à chaque changement de client
  useEffect(() => {
    document.title = `Rendez-vous : ${client}`;
  }, [client]);

  function basculerPause() {
    setChrono((prev) => ({ ...prev, enPause: !prev.enPause }));
  }

  function reinitialiser() {
    setChrono({ secondes: 0, enPause: false });
  }

  return (
    <div>
      <h2>{client}</h2>
      <p>
        {chrono.secondes} s {chrono.enPause && "(en pause)"}
      </p>
      <button onClick={basculerPause}>{chrono.enPause ? "Reprendre" : "Pause"}</button>
      <button onClick={reinitialiser}>Remettre à zéro</button>
    </div>
  );
}

/* CONVERSION EN VIEUX REACT */

interface ChronoRdvState {
  secondes: number;
  enPause: boolean;
}

class ChronoRdvClass extends React.Component<ChronoRdvProps, ChronoRdvState> {
  constructor(props: ChronoRdvProps) {
    super(props);
    this.state = { secondes: 0, enPause: false };
    this.basculerPause = this.basculerPause.bind(this);
    this.reinitialiser = this.reinitialiser.bind(this);
  }

  intervalle = 0;
  componentDidMount(): void {
    this.intervalle = setInterval(() => {
      this.setState((prev) => (prev.enPause ? null : { secondes: prev.secondes + 1 }));
    }, 1000);
    document.title = `Rendez-vous : ${this.props.client}`;
  }

  componentDidUpdate(prevProps: ChronoRdvProps) {
    if (prevProps.client !== this.props.client) {
      document.title = `Rendez-vous : ${this.props.client}`;
    }
  }

  componentWillUnmount(): void {
    clearInterval(this.intervalle);
  }

  basculerPause() {
    this.setState((prev) => ({ enPause: !prev.enPause }));
  }

  reinitialiser() {
    this.setState({ secondes: 0, enPause: false });
  }

  render(): React.ReactNode {
    return (
      <div>
        <h2>{this.props.client}</h2>
        <p>
          {this.state.secondes} s {this.state.enPause && "(en pause)"}
        </p>
        <button onClick={this.basculerPause}>{this.state.enPause ? "Reprendre" : "Pause"}</button>
        <button onClick={this.reinitialiser}>Remettre à zéro</button>
      </div>
    );
  }
}

/* Fusion des deux exercices */

export function ExerciceConversionClassFunction() {
  return (
    <div className="flex flex-col gap-8">
      <ChronoRdv client="Premier" />
      <p className="w-fit border-b">Exercice de conversion :</p>
      <ChronoRdvClass client="Deuxième" />
    </div>
  );
}

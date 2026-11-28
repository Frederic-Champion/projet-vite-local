import { Link, useLocation } from "react-router";

export function Brouillon2() {
 const location = useLocation()
  return (
    <div>
      <Link to="/brouillon2" state={{ monture: "Ray-Ban Aviator" }}>
        Recharger avec une monture
      </Link>
      {location.pathname && <p>{location.pathname}</p>}
      {location.state ? <p>{location.state["monture"]}</p> : <p>Aucune Monture</p>}
    </div>
  );
}
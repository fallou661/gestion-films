import { Link } from "react-router-dom";

export default function navbar() {
    return (
        <nav className="navbar navbar-dark bg-dark">
            <div className="container justify-content-start gap-3">
                <Link className="navbar-brand" to="/">CIN +</Link>
                <Link className="nav-link text-white" to="/">Accueil</Link>
                <Link className="nav-link text-white" to="/films">Films</Link>
                <Link className="nav-link text-white" to="/ajouter">Ajouter</Link>
                <Link className="nav-link text-white" to="/favoris">
                    Favoris
                </Link>
            </div>
        </nav>
    );
}

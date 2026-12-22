import { useState } from "react";
import FilmList from "../components/FilmList";

function Films({ films, favoris, onFavori, onSupprimer }) {
  const [recherche, setRecherche] = useState("");
  const resultats = films.filter((f) => f.titre.toLowerCase().includes(recherche.toLowerCase()));

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Liste des films</h2>
        <span className="text-secondary">{resultats.length} film(s)</span>
      </div>

      <input
        type="search"
        className="form-control mb-4"
        placeholder="Rechercher un film par son titre..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <FilmList films={resultats} favoris={favoris} onFavori={onFavori} onSupprimer={onSupprimer} />
    </div>
  );
}

export default Films;
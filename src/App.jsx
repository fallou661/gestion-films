import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";

import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

const filmsDepart = [
  { id: 1, titre: "Inception", realisateur: "Christopher Nolan", annee: 2010, genre: "Science-fiction", note: 9, image: "https://placehold.co/300x400?text=Inception" },
  { id: 2, titre: "Titanic", realisateur: "James Cameron", annee: 1997, genre: "Romance", note: 8, image: "https://placehold.co/300x400?text=Titanic" },
  { id: 3, titre: "Avatar", realisateur: "James Cameron", annee: 2009, genre: "Science-fiction", note: 9, image: "https://placehold.co/300x400?text=Avatar" },
  { id: 4, titre: "The Dark Knight", realisateur: "Christopher Nolan", annee: 2008, genre: "Action", note: 10, image: "https://placehold.co/300x400?text=Dark+Knight" },
  { id: 5, titre: "Gladiator", realisateur: "Ridley Scott", annee: 2000, genre: "Action", note: 8, image: "https://placehold.co/300x400?text=Gladiator" },
];

function App() {
  const [films, setFilms] = useState(filmsDepart);
  const [favoris, setFavoris] = useState([]);

  const basculerFavori = (id) =>
    setFavoris(favoris.includes(id) ? favoris.filter((f) => f !== id) : [...favoris, id]);

  const supprimerFilm = (id) => {
    const i = films.findIndex((f) => f.id === id);
    setFilms([...films.slice(0, i), ...films.slice(i + 1)]);
    setFavoris(favoris.filter((f) => f !== id));
  };

  return (
    <div className="bg-light min-vh-100">
      <Navbar nbFavoris={favoris.length} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil total={films.length} />} />
          <Route
            path="/films"
            element={
              <Films films={films} favoris={favoris} onFavori={basculerFavori} onSupprimer={supprimerFilm} />
            }
          />
          <Route path="/ajouter" element={<AjouterFilm />} />
          <Route path="/favoris" element={<Favoris />} />
        </Routes>
      </main>
      
    </div>
  );
}

export default App;
export default function FilmCard({ film }) {
    return (
        <div className="card h-100">
            <img src={film.image} className="card-img-top" alt={`Affiche de ${film.titre}`} />
            <div className="card-body">
                <h5 className="card-title">{film.titre}</h5>
                <p className="card-text mb-1">Réalisateur : {film.realisateur}</p>
                <p className="card-text mb-1">Année : {film.annee}</p>
                <p className="card-text mb-1">Genre : {film.genre}</p>
                <p className="card-text">Note : {film.note}/10</p>
            </div>
        </div>
    );
}

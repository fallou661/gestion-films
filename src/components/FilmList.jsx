import FilmCard from "./FilmCard";

export default function FilmList({ films }) {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
      {films.map((film) => (
        <div className="col" key={film.id}>
          <FilmCard film={film} />
        </div>
      ))}
    </div>
  );
}

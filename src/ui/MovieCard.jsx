import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <article className="movie-card">
        <img
          className="movie-card__img"
          src={
            movie.Poster && movie.Poster !== "N/A"
              ? movie.Poster
              : "/no-poster.png"
          }
          alt={`${movie.Title} poster`}
          onError={(event) => {
            if (!event.currentTarget.src.endsWith("/no-poster.png")) {
              event.currentTarget.src = "/no-poster.png";
            }
          }}
        />
        <h2 className="movie-card__title">{movie.Title}</h2>
        <p className="movie-card__year">{movie.Year}</p>
      </article>
    </Link>
  );
}

export default MovieCard;
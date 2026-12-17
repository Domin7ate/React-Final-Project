function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      {movie.Poster && movie.Poster !== "N/A" && (
        <img src={movie.Poster} alt={`${movie.Title} poster`} />
      )}
      <h2>{movie.Title}</h2>
      <p>{movie.Year}</p>
    </article>
  );
}

export default MovieCard;
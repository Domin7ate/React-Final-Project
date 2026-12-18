import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovie() {
      setLoading(true);

      setError("");

      try {
        const apiKey = process.env.REACT_APP_OMDB_API_KEY;

        const response = await fetch(
          `https://www.omdbapi.com/?i=${id}&apikey=${apiKey}`,
        );

        if (!response.ok) throw new Error("Request failed");

        const data = await response.json();

        if (data.Response === "False") {
          throw new Error(data.Error);
        }

        setMovie(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    getMovie();
  }, [id]);

  if (loading) return <p>Loading movie...</p>;

  if (error) return <p>{error}</p>;

  if (!movie) return null;

  return (
    <main className="movie-details">
      <h1>{movie.Title}</h1>

      <div className="movie-details__content">
        <img
          src={
            movie.Poster && movie.Poster !== "N/A"
              ? movie.Poster
              : "/no-poster.png"
          }
          alt={movie.Title}
          onError={(event) => {
            if (!event.currentTarget.src.endsWith("/no-poster.png")) {
              event.currentTarget.src = "/no-poster.png";
            }
          }}
        />

        <div className="movie-details__info">
          <p>Year: {movie.Year}</p>
          <p>Genre: {movie.Genre}</p>
          <p>Rating: {movie.imdbRating}</p>
          <p>Director: {movie.Director}</p>
          <p>{movie.Plot}</p>
        </div>
      </div>
    </main>
  );
}

export default MovieDetails;

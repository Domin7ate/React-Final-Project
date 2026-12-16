import { useEffect, useState } from "react";

function Home() {
  const [movies, setMovies] = useState([]);
  const [sortOrder, setSortOrder] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovies(search = "Christmas") {
      setLoading(true);
      setError("");

      try {
        const apiKey = process.env.REACT_APP_OMDB_API_KEY;
        const response = await fetch(
          `https://www.omdbapi.com/?s=${encodeURIComponent(search)}&apikey=${apiKey}`,
        );
        if (!response.ok) throw new Error("Request failed");

        const data = await response.json();
        setMovies(data.Search || []);
        if (data.Response === "False") setError(data.Error);
      } catch (fetchError) {
        console.error("Unable to load movies:", fetchError);
        setError("Unable to load movies. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    getMovies();
  }, []);

  const sortedMovies = [...movies].sort((a, b) => {
    switch (sortOrder) {
      case "a-z":
        return a.Title.localeCompare(b.Title);
      case "z-a":
        return b.Title.localeCompare(a.Title);
      case "newest":
        return Number(b.Year) - Number(a.Year);
      case "oldest":
        return Number(a.Year) - Number(b.Year);
      default:
        return 0;
    }
  });

  return (
    <main>
      <div className="controls">
        <p id="resultsInfo" className="resultsInfo">
          <span>Showing: </span>Christmas Movies
        </p>
        <div>
          <label htmlFor="sortSelect">Sort:</label>
          <select
            id="sortSelect"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="movies-grid" id="moviesGrid">
        {loading && <p>Loading movies...</p>}
        {!loading && error && <p>{error}</p>}
        {!loading &&
          !error &&
          sortedMovies.map((movie) => (
            <article className="movie-card" key={movie.imdbID}>
              {movie.Poster && movie.Poster !== "N/A" && (
                <img src={movie.Poster} alt={`${movie.Title} poster`} />
              )}
              <h2>{movie.Title}</h2>
              <p>{movie.Year}</p>
            </article>
          ))}
      </div>
      <div id="loading-spinner" style={{ display: loading ? "block" : "none" }}>
        <div className="spinner"></div>
      </div>
    </main>
  );
}

export default Home;

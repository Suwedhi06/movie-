
import { useState, useEffect } from "react";
import moviesData from "../movies.json";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setMovies(moviesData);
        setError(false);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const categories = [
    "All", "Action", "Comedy", "Romance",
    "Horror", "Sci-Fi", "Drama", "Animation"
  ];

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || movie.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main>
      <section className="hero">
        <p className="eyebrow">WELCOME TO MOVIEVERSE</p>
        <h1>Find Your Next <span>Favourite Movie.</span></h1>
        <p>Explore movies, discover genres and enjoy cinema.</p>

        <input
          className="search-input"
          type="text"
          placeholder="Search your favourite movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section className="movie-section" id="movies">
        <h2>Explore Movies</h2>

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <p className="message">Unable to load movies.</p>
        ) : filteredMovies.length === 0 ? (
          <p className="message">No movies found. Try another search!</p>
        ) : (
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>

      <footer>
        © 2026 MovieVerse | Movie Explorer
      </footer>
    </main>
  );
}

export default Home;

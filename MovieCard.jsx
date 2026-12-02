
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="poster-container">
        <img
          src={movie.poster}
          alt={movie.title}
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/300x450?text=No+Poster";
          }}
        />
        <span className="rating">⭐ {movie.rating}</span>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.year} · {movie.category}</p>
      </div>
    </Link>
  );
}

export default MovieCard;

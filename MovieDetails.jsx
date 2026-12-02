
import { useParams, Link } from "react-router-dom";
import moviesData from "../movies.json";

function MovieDetails() {
  const { id } = useParams();

  const movie = moviesData.find(
    (item) => item.id === Number(id)
  );

  if (!movie) {
    return (
      <div className="message">
        <h2>Movie Not Found</h2>
        <Link to="/">Go Home</Link>
      </div>
    );
  }

  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to Movies</Link>

      <div className="details-content">
        <img src={movie.poster} alt={movie.title} />

        <div className="details-info">
          <p className="eyebrow">MOVIE DETAILS</p>
          <h1>{movie.title}</h1>

          <div className="details-meta">
            <span>⭐ {movie.rating}/10</span>
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
          </div>

          <h3>Category</h3>
          <p>{movie.category}</p>

          <h3>Overview</h3>
          <p>{movie.description}</p>
        </div>
      </div>
    </section>
  );
}

export default MovieDetails;

import { Link } from "react-router-dom";
import s from "./MovieList.module.css";

const year = (date) => (date ? date.slice(0, 4) : "—");

function MovieList({ movies, location }) {
  return (
    <ul className={s.list}>
      {movies.map((movie) => (
        <li key={movie.id} className={s.item}>
          <Link
            to={`/movies/${movie.id}`}
            state={{ from: location }}
            className={s.card}
          >
            <div className={s.posterWrap}>
              {movie.poster_path ? (
                <img
                  className={s.poster}
                  src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
                  alt={movie.title}
                  loading="lazy"
                />
              ) : (
                <div className={s.noPoster}>{movie.title}</div>
              )}
              {movie.vote_average > 0 && (
                <span className={s.rating}>
                  ★ {movie.vote_average.toFixed(1)}
                </span>
              )}
            </div>
            <h3 className={s.title}>{movie.title}</h3>
            <p className={s.year}>{year(movie.release_date)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default MovieList;

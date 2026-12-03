import { Link } from "react-router-dom";
import { IMAGE_SIZE } from "@/constants/tmdb";
import { getImageUrl } from "@/utils/image";
import { getYear } from "@/utils/format";
import s from "./MovieList.module.css";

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
                  src={getImageUrl(movie.poster_path, IMAGE_SIZE.posterSmall)}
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
            <p className={s.year}>{getYear(movie.release_date)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default MovieList;

import { useParams } from "react-router-dom";
import { fetchMovieCast } from "../../api/tmdb-api";
import useFetch from "../../hooks/useFetch";
import Loader from "../Loader/Loader";
import s from "./MovieCast.module.css";

function MovieCast() {
  const { movieId } = useParams();
  const { data, isLoading, error } = useFetch(
    (signal) => fetchMovieCast(movieId, signal),
    [movieId]
  );

  const cast = (data ?? []).slice(0, 18);

  return (
    <div className={s.wrap}>
      {isLoading && <Loader />}
      {error && <p className={s.message}>{error}</p>}
      {cast.length > 0 ? (
        <ul className={s.castList}>
          {cast.map(({ id, name, character, profile_path }) => (
            <li className={s.castItem} key={id}>
              {profile_path ? (
                <img
                  className={s.photo}
                  src={`https://image.tmdb.org/t/p/w185${profile_path}`}
                  alt={name}
                  loading="lazy"
                />
              ) : (
                <div className={`${s.photo} ${s.initials}`} aria-hidden="true">
                  {name.charAt(0)}
                </div>
              )}
              <p className={s.name}>{name}</p>
              {character && <p className={s.character}>{character}</p>}
            </li>
          ))}
        </ul>
      ) : (
        !isLoading && !error && <p className={s.message}>No cast info available.</p>
      )}
    </div>
  );
}

export default MovieCast;

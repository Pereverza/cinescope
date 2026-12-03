import { Link, useLocation, useParams } from "react-router-dom";
import { fetchMovieCast } from "@/api";
import useFetch from "@/hooks/useFetch";
import Loader from "@/components/Loader/Loader";
import { IMAGE_SIZE } from "@/constants/tmdb";
import { getImageUrl } from "@/utils/image";
import s from "./MovieCast.module.css";

const CAST_LIMIT = 18;

function MovieCast() {
  const { movieId } = useParams();
  const location = useLocation();
  const { data, isLoading, error } = useFetch(
    (signal) => fetchMovieCast(movieId, signal),
    [movieId]
  );

  const cast = (data ?? []).slice(0, CAST_LIMIT);

  return (
    <div className={s.wrap}>
      {isLoading && <Loader />}
      {error && <p className={s.message}>{error}</p>}
      {cast.length > 0 ? (
        <ul className={s.castList}>
          {cast.map(({ id, name, character, profile_path }) => (
            <li className={s.castItem} key={id}>
              <Link
                to={`/person/${id}`}
                state={{ from: location }}
                className={s.link}
                aria-label={`${name}: see all movies`}
              >
                {profile_path ? (
                  <img
                    className={s.photo}
                    src={getImageUrl(profile_path, IMAGE_SIZE.profileSmall)}
                    alt=""
                    loading="lazy"
                  />
                ) : (
                  <div className={`${s.photo} ${s.initials}`} aria-hidden="true">
                    {name.charAt(0)}
                  </div>
                )}
                <p className={s.name}>{name}</p>
                {character && <p className={s.character}>{character}</p>}
              </Link>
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

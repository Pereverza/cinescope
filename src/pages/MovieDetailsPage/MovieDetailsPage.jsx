import { Link, NavLink, Outlet, useLocation, useParams } from "react-router-dom";
import { useEffect } from "react";
import { fetchMovieDetails } from "@/api";
import useFetch from "@/hooks/useFetch";
import Loader from "@/components/Loader/Loader";
import { IMAGE_SIZE } from "@/constants/tmdb";
import { getImageUrl } from "@/utils/image";
import { formatRuntime, getYear } from "@/utils/format";
import s from "./MovieDetailsPage.module.css";

const tabClass = ({ isActive }) => (isActive ? `${s.tab} ${s.tabActive}` : s.tab);

function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();
  const goBackLink = location?.state?.from || "/movies";

  const {
    data: movie,
    isLoading,
    error,
  } = useFetch((signal) => fetchMovieDetails(movieId, signal), [movieId]);

  useEffect(() => {
    if (movie) document.title = `${movie.title} — CineScope`;
    return () => {
      document.title = "CineScope — Movie Search";
    };
  }, [movie]);

  return (
    <section className={s.page}>
      {movie?.backdrop_path && (
        <div
          className={s.backdrop}
          style={{
            backgroundImage: `url(${getImageUrl(movie.backdrop_path, IMAGE_SIZE.backdrop)})`,
          }}
          aria-hidden="true"
        />
      )}

      <div className={`container ${s.inner}`}>
        <Link to={goBackLink} className={s.goBack}>
          ← Back
        </Link>

        {isLoading && <Loader />}
        {error && <p className={s.message}>{error}</p>}

        {movie && (
          <>
            <div className={s.details}>
              {movie.poster_path ? (
                <img
                  className={s.poster}
                  src={getImageUrl(movie.poster_path, IMAGE_SIZE.poster)}
                  alt={`${movie.title} poster`}
                />
              ) : (
                <div className={`${s.poster} ${s.noPoster}`}>{movie.title}</div>
              )}

              <div className={s.info}>
                <h1 className={s.title}>
                  {movie.title}
                  {movie.release_date && (
                    <span className={s.year}> ({getYear(movie.release_date)})</span>
                  )}
                </h1>

                {movie.tagline && <p className={s.tagline}>“{movie.tagline}”</p>}

                <div className={s.meta}>
                  {movie.vote_average > 0 && (
                    <span className={s.score}>★ {movie.vote_average.toFixed(1)}</span>
                  )}
                  {formatRuntime(movie.runtime) && (
                    <span>{formatRuntime(movie.runtime)}</span>
                  )}
                  {movie.release_date && <span>{movie.release_date}</span>}
                </div>

                {movie.genres?.length > 0 && (
                  <ul className={s.genres}>
                    {movie.genres.map(({ id, name }) => (
                      <li key={id}>
                        <Link
                          to={`/genre/${id}`}
                          state={{ from: location }}
                          className={s.genre}
                        >
                          {name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                <h2 className={s.subheading}>Overview</h2>
                <p className={s.overview}>
                  {movie.overview || "No overview available."}
                </p>
              </div>
            </div>

            <div className={s.additional}>
              <nav className={s.tabs} aria-label="Movie sections">
                <NavLink to="cast" state={{ from: goBackLink }} className={tabClass}>
                  Cast
                </NavLink>
                <NavLink to="reviews" state={{ from: goBackLink }} className={tabClass}>
                  Reviews
                </NavLink>
                <NavLink to="comments" state={{ from: goBackLink }} className={tabClass}>
                  Comments
                </NavLink>
              </nav>
              <Outlet />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default MovieDetailsPage;

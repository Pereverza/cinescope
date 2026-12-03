import { Link, NavLink, Outlet, useLocation, useParams } from "react-router-dom";
import { useEffect } from "react";
import { fetchMovieDetails } from "../../api/tmdb-api.js";
import useFetch from "../../hooks/useFetch";
import Loader from "../../components/Loader/Loader";
import s from "./MovieDetailsPage.module.css";

const formatRuntime = (minutes) =>
  minutes ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : null;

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
            backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})`,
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
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={`${movie.title} poster`}
                />
              ) : (
                <div className={`${s.poster} ${s.noPoster}`}>{movie.title}</div>
              )}

              <div className={s.info}>
                <h1 className={s.title}>
                  {movie.title}
                  {movie.release_date && (
                    <span className={s.year}> ({movie.release_date.slice(0, 4)})</span>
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
                      <li key={id} className={s.genre}>
                        {name}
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

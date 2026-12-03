import { Link, useLocation } from "react-router-dom";
import { fetchTrendingMovies } from "../../api/tmdb-api.js";
import useFetch from "../../hooks/useFetch";
import MovieList from "../../components/MovieList/MovieList";
import Loader from "../../components/Loader/Loader";
import s from "./HomePage.module.css";

function HomePage() {
  const location = useLocation();
  const { data, isLoading, error } = useFetch(fetchTrendingMovies, []);

  const movies = data ?? [];
  const [featured] = movies;

  const heroStyle = featured?.backdrop_path
    ? {
        backgroundImage: `url(https://image.tmdb.org/t/p/w1280${featured.backdrop_path})`,
      }
    : undefined;

  return (
    <>
      {featured && (
        <section className={s.hero} style={heroStyle}>
          <div className={`container ${s.heroContent}`}>
            <span className={s.badge}>#1 trending today</span>
            <h1 className={s.heroTitle}>{featured.title}</h1>
            <p className={s.heroText}>{featured.overview}</p>
            <div className={s.heroActions}>
              <Link
                to={`/movies/${featured.id}`}
                state={{ from: location }}
                className={s.primaryBtn}
              >
                View details
              </Link>
              <Link to="/movies" className={s.ghostBtn}>
                Search movies
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className={s.section}>
        <div className="container">
          <h2 className={s.title}>Trending today</h2>
          {isLoading && <Loader />}
          {error && <p className={s.message}>Could not load movies. {error}</p>}
          {!isLoading && !error && movies.length === 0 && (
            <p className={s.message}>No trending movies right now.</p>
          )}
          <MovieList movies={movies} location={location} />
        </div>
      </section>
    </>
  );
}

export default HomePage;

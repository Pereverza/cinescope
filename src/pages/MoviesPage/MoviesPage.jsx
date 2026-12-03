import { useState, useEffect } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { searchMovies, getErrorMessage, isCanceled } from "../../api/tmdb-api";
import MovieList from "../../components/MovieList/MovieList";
import Loader from "../../components/Loader/Loader";
import s from "./MoviesPage.module.css";

const SUGGESTIONS = ["Dune", "Interstellar", "Barbie", "Oppenheimer", "Inception"];

const MoviesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";
  const [input, setInput] = useState(query);

  // the page number belongs to a query: a new query always starts from page 1
  const [pageState, setPageState] = useState({ query, page: 1 });
  const page = pageState.query === query ? pageState.page : 1;

  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const location = useLocation();

  useEffect(() => {
    setInput(query);
  }, [query]);

  const runSearch = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setSearchParams({ query: trimmed });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(input);
  };

  useEffect(() => {
    if (!query) {
      setMovies([]);
      setTotalPages(0);
      setTotalResults(0);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await searchMovies(query, page, controller.signal);

        setMovies((prev) => {
          if (page === 1) return data.results;
          const known = new Set(prev.map(({ id }) => id));
          return [...prev, ...data.results.filter(({ id }) => !known.has(id))];
        });
        setTotalPages(data.totalPages);
        setTotalResults(data.totalResults);
      } catch (err) {
        if (!isCanceled(err)) setError(getErrorMessage(err));
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchData();
    return () => controller.abort();
  }, [query, page]);

  const loadMore = () => setPageState({ query, page: page + 1 });

  const nothingFound = query && !isLoading && !error && movies.length === 0;
  const canLoadMore = !isLoading && !error && page < totalPages;

  return (
    <section className={s.section}>
      <div className="container">
        <h1 className={s.heading}>Find your next movie</h1>
        <p className={s.sub}>Search millions of films by title.</p>

        <form onSubmit={handleSubmit} className={s.form} role="search">
          <span className={s.icon} aria-hidden="true">⌕</span>
          <input
            className={s.input}
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search movies..."
            aria-label="Movie title"
          />
          <button className={s.button} type="submit">
            Search
          </button>
        </form>

        {!query && (
          <div className={s.chips}>
            <span className={s.chipsLabel}>Try:</span>
            {SUGGESTIONS.map((title) => (
              <button
                key={title}
                type="button"
                className={s.chip}
                onClick={() => runSearch(title)}
              >
                {title}
              </button>
            ))}
          </div>
        )}

        <div aria-live="polite">
          {query && movies.length > 0 && (
            <p className={s.count}>
              {totalResults.toLocaleString("en-US")} results for{" "}
              <strong>“{query}”</strong>
            </p>
          )}
          {error && <p className={s.message}>{error}</p>}
          {nothingFound && (
            <p className={s.message}>
              Nothing found for “{query}”. Try another title.
            </p>
          )}
        </div>

        {movies.length > 0 && <MovieList movies={movies} location={location} />}
        {isLoading && <Loader />}

        {canLoadMore && (
          <div className={s.more}>
            <button type="button" className={s.moreBtn} onClick={loadMore}>
              Load more
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default MoviesPage;

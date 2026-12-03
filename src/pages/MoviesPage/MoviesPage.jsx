import { useState, useEffect } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { searchMovies } from "@/api";
import usePaginatedFetch from "@/hooks/usePaginatedFetch";
import MovieList from "@/components/MovieList/MovieList";
import LoadMore from "@/components/LoadMore/LoadMore";
import Loader from "@/components/Loader/Loader";
import { SEARCH_SUGGESTIONS } from "@/constants/search";
import s from "./MoviesPage.module.css";

const MoviesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";
  const [input, setInput] = useState(query);
  const location = useLocation();

  const {
    items: movies,
    isLoading,
    error,
    totalResults,
    canLoadMore,
    loadMore,
  } = usePaginatedFetch(
    (page, signal) => searchMovies(query, page, signal),
    query,
    Boolean(query)
  );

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

  const nothingFound = query && !isLoading && !error && movies.length === 0;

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
            {SEARCH_SUGGESTIONS.map((title) => (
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
        <LoadMore canLoadMore={canLoadMore} onLoadMore={loadMore} />
      </div>
    </section>
  );
};

export default MoviesPage;

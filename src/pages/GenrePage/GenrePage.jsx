import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { fetchGenres, fetchMoviesByGenre } from "@/api";
import useFetch from "@/hooks/useFetch";
import usePaginatedFetch from "@/hooks/usePaginatedFetch";
import BackLink from "@/components/BackLink/BackLink";
import MovieList from "@/components/MovieList/MovieList";
import LoadMore from "@/components/LoadMore/LoadMore";
import Loader from "@/components/Loader/Loader";
import s from "./GenrePage.module.css";

function GenrePage() {
  const { genreId } = useParams();
  const location = useLocation();

  const { data: genres } = useFetch((signal) => fetchGenres(signal), []);
  const genreName = genres?.find(({ id }) => String(id) === genreId)?.name;

  const {
    items: movies,
    isLoading,
    error,
    totalResults,
    canLoadMore,
    loadMore,
  } = usePaginatedFetch(
    (page, signal) => fetchMoviesByGenre(genreId, page, signal),
    genreId
  );

  useEffect(() => {
    if (genreName) document.title = `${genreName} movies — CineScope`;
    return () => {
      document.title = "CineScope — Movie Search";
    };
  }, [genreName]);

  return (
    <section className={s.section}>
      <div className="container">
        <BackLink fallback="/" />

        <p className={s.label}>Genre</p>
        <h1 className={s.heading}>{genreName ?? "Movies"}</h1>
        {movies.length > 0 && (
          <p className={s.count}>
            {totalResults.toLocaleString("en-US")} movies, most popular first
          </p>
        )}

        {error && <p className={s.message}>{error}</p>}
        {!isLoading && !error && movies.length === 0 && (
          <p className={s.message}>No movies found for this genre.</p>
        )}

        <MovieList movies={movies} location={location} />
        {isLoading && <Loader />}
        <LoadMore canLoadMore={canLoadMore} onLoadMore={loadMore} />
      </div>
    </section>
  );
}

export default GenrePage;

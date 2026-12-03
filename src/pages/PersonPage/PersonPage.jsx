import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { fetchMoviesByActor, fetchPerson } from "@/api";
import useFetch from "@/hooks/useFetch";
import usePaginatedFetch from "@/hooks/usePaginatedFetch";
import BackLink from "@/components/BackLink/BackLink";
import MovieList from "@/components/MovieList/MovieList";
import LoadMore from "@/components/LoadMore/LoadMore";
import Loader from "@/components/Loader/Loader";
import { IMAGE_SIZE } from "@/constants/tmdb";
import { getImageUrl } from "@/utils/image";
import s from "./PersonPage.module.css";

function PersonPage() {
  const { personId } = useParams();
  const location = useLocation();

  const { data: person, error: personError } = useFetch(
    (signal) => fetchPerson(personId, signal),
    [personId]
  );

  const {
    items: movies,
    isLoading,
    error,
    totalResults,
    canLoadMore,
    loadMore,
  } = usePaginatedFetch(
    (page, signal) => fetchMoviesByActor(personId, page, signal),
    personId
  );

  useEffect(() => {
    if (person?.name) document.title = `${person.name} — CineScope`;
    return () => {
      document.title = "CineScope — Movie Search";
    };
  }, [person]);

  return (
    <section className={s.section}>
      <div className="container">
        <BackLink fallback="/" />

        {personError && <p className={s.message}>{personError}</p>}

        {person && (
          <div className={s.profile}>
            {person.profile_path ? (
              <img
                className={s.photo}
                src={getImageUrl(person.profile_path, IMAGE_SIZE.profile)}
                alt={person.name}
              />
            ) : (
              <div className={`${s.photo} ${s.initials}`} aria-hidden="true">
                {person.name.charAt(0)}
              </div>
            )}

            <div className={s.info}>
              <p className={s.label}>{person.known_for_department || "Actor"}</p>
              <h1 className={s.name}>{person.name}</h1>
              <p className={s.meta}>
                {[person.birthday, person.place_of_birth].filter(Boolean).join(" · ")}
              </p>
              {person.biography && <p className={s.bio}>{person.biography}</p>}
            </div>
          </div>
        )}

        <h2 className={s.subheading}>
          Movies
          {movies.length > 0 && (
            <span className={s.count}> ({totalResults.toLocaleString("en-US")})</span>
          )}
        </h2>

        {error && <p className={s.message}>{error}</p>}
        {!isLoading && !error && movies.length === 0 && (
          <p className={s.message}>No movies found for this person.</p>
        )}

        <MovieList movies={movies} location={location} />
        {isLoading && <Loader />}
        <LoadMore canLoadMore={canLoadMore} onLoadMore={loadMore} />
      </div>
    </section>
  );
}

export default PersonPage;

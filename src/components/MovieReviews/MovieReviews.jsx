import { useParams } from "react-router-dom";
import { fetchMovieReviews } from "../../api/tmdb-api";
import useFetch from "../../hooks/useFetch";
import Loader from "../Loader/Loader";
import s from "./MovieReviews.module.css";

function MovieReviews() {
  const { movieId } = useParams();
  const { data, isLoading, error } = useFetch(
    (signal) => fetchMovieReviews(movieId, signal),
    [movieId]
  );

  const reviews = data ?? [];

  return (
    <div className={s.container}>
      {isLoading && <Loader />}
      {error && <p className={s.message}>{error}</p>}
      {reviews.length > 0 ? (
        <ul className={s.list}>
          {reviews.map(({ id, author, content }) => (
            <li key={id} className={s.review}>
              <h3 className={s.author}>{author}</h3>
              <p className={s.text}>{content}</p>
            </li>
          ))}
        </ul>
      ) : (
        !isLoading && !error && <p className={s.message}>No reviews available.</p>
      )}
    </div>
  );
}

export default MovieReviews;

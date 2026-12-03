import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Navigation from "@/components/Navigation/Navigation";
import Loader from "@/components/Loader/Loader";

const HomePage = lazy(() => import("@/pages/HomePage/HomePage"));
const MoviesPage = lazy(() => import("@/pages/MoviesPage/MoviesPage"));
const MovieDetailsPage = lazy(() =>
  import("@/pages/MovieDetailsPage/MovieDetailsPage")
);
const GenrePage = lazy(() => import("@/pages/GenrePage/GenrePage"));
const PersonPage = lazy(() => import("@/pages/PersonPage/PersonPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage/NotFoundPage"));

const MovieCast = lazy(() =>
  import("@/features/movie-details/MovieCast/MovieCast")
);
const MovieReviews = lazy(() =>
  import("@/features/movie-details/MovieReviews/MovieReviews")
);
const MovieComments = lazy(() =>
  import("@/features/movie-details/MovieComments/MovieComments")
);

function App() {
  return (
    <>
      <Navigation />
      <main>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movies" element={<MoviesPage />} />
            <Route path="/movies/:movieId" element={<MovieDetailsPage />}>
              <Route path="cast" element={<MovieCast />} />
              <Route path="reviews" element={<MovieReviews />} />
              <Route path="comments" element={<MovieComments />} />
            </Route>
            <Route path="/genre/:genreId" element={<GenrePage />} />
            <Route path="/person/:personId" element={<PersonPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}

export default App;

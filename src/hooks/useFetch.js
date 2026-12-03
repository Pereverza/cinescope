import { useEffect, useState } from "react";
import { getErrorMessage, isCanceled } from "../api/tmdb-api";

/**
 * Runs `fetcher(signal)` whenever `deps` change.
 * - cancels the previous request, so a slow old response can never overwrite a newer one;
 * - resets data/error on every new request;
 * - returns a human-friendly error message.
 */
function useFetch(fetcher, deps) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    setError(null);
    setData(null);

    fetcher(controller.signal)
      .then(setData)
      .catch((err) => {
        if (!isCanceled(err)) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, isLoading, error };
}

export default useFetch;

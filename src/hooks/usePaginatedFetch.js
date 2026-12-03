import { useCallback, useEffect, useState } from "react";
import { getErrorMessage, isCanceled } from "@/api";

/**
 * Loads a paginated list and appends the next page on demand.
 * - `fetchPage(page, signal)` must resolve to { results, totalPages, totalResults };
 * - `resetKey` identifies the list (for example a search query): when it changes,
 *   the list starts again from page 1;
 * - `enabled = false` clears the list and does not call the API;
 * - requests are cancelled, so a slow old response can never overwrite a newer one.
 */
function usePaginatedFetch(fetchPage, resetKey, enabled = true) {
  const [pageState, setPageState] = useState({ key: resetKey, page: 1 });
  const page = pageState.key === resetKey ? pageState.page : 1;

  const [items, setItems] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(enabled);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) {
      setItems([]);
      setTotalPages(0);
      setTotalResults(0);
      setError(null);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();

    const load = async () => {
      try {
        setIsLoading(true);
        setError(null);
        if (page === 1) setItems([]);

        const data = await fetchPage(page, controller.signal);

        setItems((prev) => {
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

    load();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, page, enabled]);

  const loadMore = useCallback(
    () => setPageState({ key: resetKey, page: page + 1 }),
    [resetKey, page]
  );

  const canLoadMore = enabled && !isLoading && !error && page < totalPages;

  return { items, isLoading, error, totalResults, canLoadMore, loadMore };
}

export default usePaginatedFetch;

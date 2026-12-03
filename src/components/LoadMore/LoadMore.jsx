import { useEffect, useRef } from "react";
import s from "./LoadMore.module.css";

/**
 * Infinite scroll: when this block gets close to the viewport, the next page
 * is requested. The "Load more" button stays as a fallback for keyboard users
 * and browsers without IntersectionObserver.
 */
function LoadMore({ canLoadMore, onLoadMore }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !canLoadMore || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onLoadMore();
      },
      { rootMargin: "600px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [canLoadMore, onLoadMore]);

  if (!canLoadMore) return null;

  return (
    <div ref={ref} className={s.more}>
      <button type="button" className={s.button} onClick={onLoadMore}>
        Load more
      </button>
    </div>
  );
}

export default LoadMore;

import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight, Loader2 } from "lucide-react";
import Badge from "./Badge";
import { useApp } from "../context/AppContext";
import { loadWeeklyArchiveBatch } from "../utils/weeklyChallenge";

const PAGE_SIZE = 3;
const MAX_ARCHIVE_WEEKS = 5;

export default function WeeklyArchiveList() {
  const { progress } = useApp();
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef(null);
  const loadedCountRef = useRef(0);
  const loadingRef = useRef(false);

  const loadMore = useCallback(async () => {
    if (loadingRef.current || loadedCountRef.current >= MAX_ARCHIVE_WEEKS) {
      setHasMore(false);
      return;
    }
    loadingRef.current = true;
    setIsLoading(true);

    const startOffset = -(loadedCountRef.current + 1);
    const remaining = MAX_ARCHIVE_WEEKS - loadedCountRef.current;
    const batchCount = Math.min(PAGE_SIZE, remaining);

    const batch = await loadWeeklyArchiveBatch(startOffset, batchCount);
    loadedCountRef.current += batch.length;

    setItems((prev) => {
      const seen = new Set(prev.map((p) => p.weekKey));
      const fresh = batch.filter((b) => !seen.has(b.weekKey));
      return [...prev, ...fresh];
    });

    if (loadedCountRef.current >= MAX_ARCHIVE_WEEKS || batch.length === 0) {
      setHasMore(false);
    }

    loadingRef.current = false;
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadMore();
  }, [loadMore]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "160px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  return (
    <div className="weekly-archive-wrap">
      <div className="weekly-archive-list">
        {items.map((entry, idx) => {
          const { weekKey, dateRange, challenge } = entry;
          const isWeeklyCleared = (progress.completedWeeklyKeys || []).includes(weekKey);
          const isSolved = progress.completedChallengeIds.includes(challenge.id);

          return (
            <Link
              key={weekKey}
              to={`/problem/${challenge.slug}`}
              className="weekly-archive-row"
            >
              <div className="weekly-archive-week">
                <span className="weekly-archive-week-num">
                  <span className="weekly-archive-index">{idx + 1}</span>
                  Weekly #{idx + 1}
                </span>
                <span className="weekly-archive-week-dates">{dateRange}</span>
              </div>

              <div className="weekly-archive-info">
                <span className="weekly-archive-title">{challenge.title}</span>
                <span className="weekly-archive-cat">{challenge.category}</span>
              </div>

              <Badge tone={challenge.difficulty.toLowerCase()}>{challenge.difficulty}</Badge>

              <div className="weekly-archive-status">
                {isWeeklyCleared ? (
                  <span className="weekly-status-done">
                    <CheckCircle2 size={15} /> Weekly Cleared
                  </span>
                ) : isSolved ? (
                  <span className="weekly-status-done">
                    <CheckCircle2 size={15} /> Solved
                  </span>
                ) : (
                  <span className="weekly-status-practice">
                    Practice <ArrowRight size={13} />
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {hasMore && (
        <div ref={sentinelRef} className="weekly-archive-loader">
          <button
            type="button"
            className="weekly-archive-load-btn"
            onClick={loadMore}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 size={14} className="spin-icon" />
                <span>Loading past weeks...</span>
              </>
            ) : (
              <span>Load older weekly challenges</span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

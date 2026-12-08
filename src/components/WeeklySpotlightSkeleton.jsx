import "./WeeklyChallengeSpotlight.css";

export default function WeeklySpotlightSkeleton({ variant = "spotlight" }) {
  if (variant === "page") {
    return (
      <div className="page weekly-page" aria-busy="true" aria-label="Loading Weekly Arena">
        <div className="weekly-spotlight-skeleton">
          <div className="skeleton-line skeleton-line-sm" />
          <div className="skeleton-line skeleton-line-lg" />
          <div className="skeleton-line skeleton-line-md" />
        </div>
        <div className="weekly-spotlight-skeleton">
          <div className="skeleton-line skeleton-line-lg" />
          <div className="skeleton-line skeleton-line-md" />
        </div>
      </div>
    );
  }

  return (
    <div className="weekly-spotlight-skeleton" aria-busy="true" aria-label="Loading weekly challenge">
      <div className="skeleton-line skeleton-line-sm" />
      <div className="skeleton-line skeleton-line-lg" />
      <div className="skeleton-line skeleton-line-md" />
    </div>
  );
}

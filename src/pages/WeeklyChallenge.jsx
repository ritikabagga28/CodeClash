import { Suspense, lazy, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Flame,
  Clock,
  Zap,
  Trophy,
  CheckCircle2,
  ArrowRight,
  Shuffle,
  Calendar,
  Award,
} from "lucide-react";
import Badge from "../components/Badge";
import WeeklySpotlightSkeleton from "../components/WeeklySpotlightSkeleton";
import { useApp } from "../context/AppContext";
import { formatCountdown, loadWeeklyChallengeAsync } from "../utils/weeklyChallenge";
import "./WeeklyChallenge.css";

const WeeklyArchiveList = lazy(() => import("../components/WeeklyArchiveList"));

export default function WeeklyChallenge() {
  const { progress } = useApp();
  const [weekly, setWeekly] = useState(null);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    let active = true;
    loadWeeklyChallengeAsync(0).then((data) => {
      if (!active || !data) return;
      setWeekly(data);
      setCountdown(formatCountdown(data.end.getTime() - Date.now()));
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!weekly) return;
    const timer = setInterval(() => {
      const remaining = weekly.end.getTime() - Date.now();
      setCountdown(formatCountdown(remaining));
      if (remaining <= 0) {
        loadWeeklyChallengeAsync(0).then((nextData) => {
          if (nextData) setWeekly(nextData);
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [weekly]);

  if (!weekly || !weekly.challenge) {
    return <WeeklySpotlightSkeleton variant="page" />;
  }

  const { challenge, weekKey, weekNumber, dateRange, bonusXp, bonusPoints } = weekly;
  const completedWeeklyKeys = progress.completedWeeklyKeys || [];
  const isClearedThisWeek = completedWeeklyKeys.includes(weekKey);
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="page weekly-page">
      <section className="weekly-hero">
        <div className="weekly-hero-main">
          <div className="weekly-hero-badges">
            <span className="weekly-week-pill">
              <Flame size={13} />
              WEEK {weekNumber} · {dateRange}
            </span>
            <Badge tone={challenge.difficulty.toLowerCase()}>{challenge.difficulty}</Badge>
            {isClearedThisWeek && (
              <span className="weekly-cleared-pill">
                <CheckCircle2 size={13} /> CLEARED THIS WEEK
              </span>
            )}
          </div>

          <h1 className="weekly-hero-title">{challenge.title}</h1>
          <p className="weekly-hero-desc">{challenge.description}</p>

          <div className="weekly-hero-stats">
            <span className="weekly-hero-stat">
              <Calendar size={14} /> {challenge.category}
            </span>
            <span className="weekly-hero-stat">
              <Zap size={14} /> {challenge.xp} Base XP
            </span>
            <span className="weekly-hero-stat bonus">
              +{bonusXp} Bonus XP &amp; +{bonusPoints} Bonus Pts
            </span>
            <span className="weekly-hero-stat">
              <Trophy size={14} /> {completedWeeklyKeys.length} Weekly Clears
            </span>
          </div>
        </div>

        <div className="weekly-hero-side">
          <span className="weekly-countdown-label">
            <Clock size={13} /> Next Random Draw In
          </span>

          <div className="weekly-countdown-grid" aria-live="polite">
            <div className="weekly-countdown-box">
              <span className="weekly-countdown-val">{pad(countdown.days)}</span>
              <span className="weekly-countdown-unit">Days</span>
            </div>
            <div className="weekly-countdown-box">
              <span className="weekly-countdown-val">{pad(countdown.hours)}</span>
              <span className="weekly-countdown-unit">Hrs</span>
            </div>
            <div className="weekly-countdown-box">
              <span className="weekly-countdown-val">{pad(countdown.minutes)}</span>
              <span className="weekly-countdown-unit">Min</span>
            </div>
            <div className="weekly-countdown-box">
              <span className="weekly-countdown-val">{pad(countdown.seconds)}</span>
              <span className="weekly-countdown-unit">Sec</span>
            </div>
          </div>

          <Link
            to={`/problem/${challenge.slug}`}
            state={{ fromWeekly: true }}
            className="weekly-enter-btn"
          >
            <span>{isClearedThisWeek ? "REPLAY WEEKLY CLASH" : "SOLVE WEEKLY CHALLENGE"}</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="weekly-rules-grid" aria-label="Weekly Clash rules">
        <div className="weekly-rule-card">
          <Shuffle size={18} className="weekly-rule-icon" />
          <h3>Random Draw Every Week</h3>
          <p>
            Every Monday at 00:00, a deterministic seeded draw picks a fresh challenge from Easy,
            Medium, or Hard without immediate repeats.
          </p>
        </div>
        <div className="weekly-rule-card">
          <Zap size={18} className="weekly-rule-icon" />
          <h3>Weekly Bonus Rewards</h3>
          <p>
            Passing all test cases during the active week grants +{bonusXp} Bonus XP and +
            {bonusPoints} Bonus Points, even if you solved it earlier.
          </p>
        </div>
        <div className="weekly-rule-card">
          <Award size={18} className="weekly-rule-icon" />
          <h3>Open Arena Access</h3>
          <p>
            Weekly challenges bypass tier locks so every competitor can test their Java skills
            against high-level problems right away.
          </p>
        </div>
      </section>

      <section className="weekly-archive-section">
        <div className="weekly-archive-header">
          <h2>Past Weekly Challenges</h2>
          <span>Lazy-loaded as you scroll</span>
        </div>

        <Suspense fallback={<WeeklySpotlightSkeleton />}>
          <WeeklyArchiveList />
        </Suspense>
      </section>
    </div>
  );
}

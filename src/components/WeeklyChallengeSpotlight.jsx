import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Clock, Flame, Zap, Trophy, CheckCircle2, ArrowRight } from "lucide-react";
import Badge from "./Badge";
import WeeklySpotlightSkeleton from "./WeeklySpotlightSkeleton";
import { useApp } from "../context/AppContext";
import { formatCountdown, loadWeeklyChallengeAsync } from "../utils/weeklyChallenge";
import "./WeeklyChallengeSpotlight.css";

export default function WeeklyChallengeSpotlight() {
  const { progress } = useApp();
  const [weekly, setWeekly] = useState(null);
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    let active = true;
    loadWeeklyChallengeAsync(0).then((data) => {
      if (!active || !data) return;
      setWeekly(data);
      setCountdown(formatCountdown(data.end.getTime() - Date.now()).label);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!weekly) return;
    const interval = setInterval(() => {
      const remaining = weekly.end.getTime() - Date.now();
      setCountdown(formatCountdown(remaining).label);
      if (remaining <= 0) {
        loadWeeklyChallengeAsync(0).then((nextData) => {
          if (nextData) setWeekly(nextData);
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [weekly]);

  if (!weekly || !weekly.challenge) {
    return <WeeklySpotlightSkeleton />;
  }

  const { challenge, weekKey, weekNumber, dateRange, bonusXp, bonusPoints } = weekly;
  const isClearedThisWeek = (progress.completedWeeklyKeys || []).includes(weekKey);

  return (
    <section className="weekly-spotlight" aria-label="Weekly Challenge">
      <div className="weekly-spotlight-left">
        <div className="weekly-spotlight-meta">
          <span className="weekly-spotlight-eyebrow">
            <Flame size={13} />
            WEEKLY CLASH · WEEK {weekNumber} ({dateRange})
          </span>
          <span className="weekly-spotlight-timer" title="Time until next random weekly challenge">
            <Clock size={12} />
            Resets in {countdown}
          </span>
        </div>

        <div className="weekly-spotlight-title-row">
          <h2 className="weekly-spotlight-title">{challenge.title}</h2>
          <Badge tone={challenge.difficulty.toLowerCase()}>{challenge.difficulty}</Badge>
          {isClearedThisWeek && (
            <span className="weekly-spotlight-cleared">
              <CheckCircle2 size={14} /> Weekly Cleared
            </span>
          )}
        </div>

        <p className="weekly-spotlight-desc">{challenge.description}</p>

        <div className="weekly-spotlight-tags">
          <span className="weekly-spotlight-tag">{challenge.category}</span>
          <span className="weekly-spotlight-tag">
            <Zap size={13} /> {challenge.xp} XP
          </span>
          <span className="weekly-spotlight-tag weekly-spotlight-bonus">
            +{bonusXp} Bonus XP &amp; +{bonusPoints} Bonus Pts
          </span>
          <span className="weekly-spotlight-tag">
            <Trophy size={13} /> Open to all levels
          </span>
        </div>
      </div>

      <div className="weekly-spotlight-actions">
        <Link
          to={`/problem/${challenge.slug}`}
          state={{ fromWeekly: true }}
          className="weekly-spotlight-cta"
        >
          <span>{isClearedThisWeek ? "REPLAY CLASH" : "ENTER WEEKLY CLASH"}</span>
          <ArrowRight size={14} />
        </Link>
        <Link to="/weekly" className="weekly-spotlight-archive-link">
          <Calendar size={12} />
          <span>View Weekly Arena &amp; Archive</span>
        </Link>
      </div>
    </section>
  );
}

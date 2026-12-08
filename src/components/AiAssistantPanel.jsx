import { Sparkles, Lightbulb, Bug, Code2, X, Loader2 } from "lucide-react";
import { useAiAssistant } from "../hooks/useAiAssistant";
import "./AiAssistantPanel.css";

export default function AiAssistantPanel({
  challenge,
  code,
  compileError,
  failedTest,
  onClose,
}) {
  const {
    reply,
    source,
    activeMode,
    isLoading,
    error,
    remaining,
    maxAssists,
    askMentor,
  } = useAiAssistant(challenge);

  const isExhausted = remaining === 0;

  return (
    <section className="ai-panel" aria-label="Limited AI Coding Mentor">
      <div className="ai-panel-header">
        <div className="ai-panel-title-wrap">
          <Sparkles size={16} className="ai-panel-icon" />
          <h3 className="ai-panel-title">AI Mentor</h3>
          <span className="ai-panel-limit">
            {remaining}/{maxAssists} assists left
          </span>
        </div>

        <button
          type="button"
          className="ai-panel-close"
          onClick={onClose}
          title="Close AI Mentor"
          aria-label="Close AI Mentor"
        >
          <X size={14} />
        </button>
      </div>

      <div className="ai-panel-actions">
        <button
          type="button"
          className={`ai-action-btn${activeMode === "hint" && reply ? " active" : ""}`}
          disabled={isLoading || isExhausted}
          onClick={() => askMentor({ mode: "hint", code, compileError, failedTest })}
        >
          <Lightbulb size={13} />
          <span>Get Hint</span>
        </button>

        <button
          type="button"
          className={`ai-action-btn${activeMode === "error" && reply ? " active" : ""}`}
          disabled={isLoading || isExhausted}
          onClick={() => askMentor({ mode: "error", code, compileError, failedTest })}
        >
          <Bug size={13} />
          <span>Explain Error</span>
        </button>

        <button
          type="button"
          className={`ai-action-btn${activeMode === "review" && reply ? " active" : ""}`}
          disabled={isLoading || isExhausted}
          onClick={() => askMentor({ mode: "review", code, compileError, failedTest })}
        >
          <Code2 size={13} />
          <span>Review Code</span>
        </button>
      </div>

      {isLoading && (
        <div className="ai-panel-loading">
          <Loader2 size={14} className="ai-spin" />
          <span>Analyzing your Java code...</span>
        </div>
      )}

      {!isLoading && error && <p className="ai-panel-empty">{error}</p>}

      {!isLoading && !error && reply && (
        <div className="ai-panel-output">
          <div className="ai-output-meta">
            <span>{activeMode} feedback</span>
            <span>{source === "gemini" ? "Gemini AI" : "Built-in Mentor"}</span>
          </div>
          <p className="ai-output-text">{reply}</p>
        </div>
      )}

      {!isLoading && !reply && !error && (
        <p className="ai-panel-empty">
          Choose an action above for quick guidance (limited to {maxAssists} assists per problem).
        </p>
      )}
    </section>
  );
}

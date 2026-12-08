import { useEffect, useMemo, useRef, useState } from "react";
import { Play, Send, RotateCcw, Terminal, Timer } from "lucide-react";
import Button from "./Button";
import { useCodeTextarea } from "../hooks/useCodeTextarea";
import "./CodeEditor.css";

function formatTimer(totalSeconds) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

/**
 * A deliberately simple code surface: a styled <textarea> with a line-number
 * gutter, not a real IDE. Compilation and execution are never faked here —
 * this component just captures the source; Run/Submit hand off to the real
 * online compiler in utils/compiler.js via the onRun/onSubmit callbacks.
 *
 * It does pick up the handful of typing habits that make a plain textarea
 * feel less hostile for writing Java in — auto-indent and bracket-closing
 * from useCodeTextarea — without becoming a syntax-highlighting IDE.
 */
export default function CodeEditor({ code, onChange, onRun, onSubmit, onReset, isRunning, isSubmitting }) {
  const lineCount = useMemo(() => Math.max(code.split("\n").length, 1), [code]);
  const lineNumbers = useMemo(() => Array.from({ length: lineCount }, (_, i) => i + 1), [lineCount]);
  const gutterRef = useRef(null);
  const { textareaRef, handleKeyDown } = useCodeTextarea(code, onChange);
  const [timerRunId, setTimerRunId] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const isTimerRunning = timerRunId > 0;

  useEffect(() => {
    if (timerRunId === 0) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunId]);

  function handleTimerClick() {
    setElapsedSeconds(0);
    setTimerRunId((id) => id + 1);
  }

  function syncGutterScroll(e) {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = e.target.scrollTop;
    }
  }

  return (
    <div className="editor">
      <div className="editor-toolbar">
        <span className="editor-lang">
          <Terminal size={14} />
          Java 17
        </span>
        <div className="editor-toolbar-actions">
          <button
            type="button"
            className={`editor-timer-btn${isTimerRunning ? " running" : ""}`}
            onClick={handleTimerClick}
            title={isTimerRunning ? "Restart timer from 00:00" : "Start coding timer"}
            aria-label={isTimerRunning ? "Restart coding timer" : "Start coding timer"}
          >
            <Timer size={13} />
            <span>{isTimerRunning ? formatTimer(elapsedSeconds) : "Timer"}</span>
          </button>
          <button type="button" className="editor-reset" onClick={onReset} title="Reset to starter code">
            <RotateCcw size={13} />
            Reset
          </button>
        </div>
      </div>

      <div className="editor-surface">
        <div className="editor-gutter" aria-hidden="true" ref={gutterRef}>
          {lineNumbers.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          className="editor-textarea code-surface"
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={syncGutterScroll}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          wrap="off"
          aria-label="Java code editor"
        />
      </div>

      <div className="editor-actions">
        <Button variant="ghost" icon={Play} onClick={onRun} loading={isRunning} disabled={isSubmitting}>
          Run Code
        </Button>
        <Button variant="success" icon={Send} onClick={onSubmit} loading={isSubmitting} disabled={isRunning}>
          Submit
        </Button>
      </div>
    </div>
  );
}

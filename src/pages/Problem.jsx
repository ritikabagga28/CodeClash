import { Suspense, lazy, useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ChevronLeft,
  AlertTriangle,
  Terminal,
  BookOpen,
  X,
  ExternalLink,
  Copy,
  Check,
  Search,
  Lightbulb,
  Table,
  Flame,
  Sparkles,
} from "lucide-react";
import Badge from "../components/Badge";
import CodeEditor from "../components/CodeEditor";
import TestCase from "../components/TestCase";
import { useApp } from "../context/AppContext";
import { CHALLENGES } from "../data/challenges";
import { JAVA_THEORY_TOPICS } from "../data/javaTheory";
import { runAgainstTestCases } from "../utils/compiler";
import { getWeeklyChallenge } from "../utils/weeklyChallenge";
import "./Problem.css";

const AiAssistantPanel = lazy(() => import("../components/AiAssistantPanel"));

const RUN_SAMPLE_SIZE = 3;

export default function Problem() {
  const { slug } = useParams();
  return <ProblemContent key={slug} slug={slug} />;
}

function ProblemContent({ slug }) {
  const navigate = useNavigate();
  const { customChallenges, completeChallenge, progress } = useApp();

  const challenge = useMemo(
    () => [...CHALLENGES, ...customChallenges].find((c) => c.slug === slug),
    [slug, customChallenges]
  );

  const sampleCases = useMemo(
    () => (challenge ? challenge.testCases.slice(0, RUN_SAMPLE_SIZE) : []),
    [challenge]
  );

  const weekly = useMemo(() => getWeeklyChallenge(CHALLENGES), []);
  const isWeeklyChallenge = Boolean(challenge && weekly?.challenge?.id === challenge.id);

  const [code, setCode] = useState(challenge?.starterCode || "");
  const [results, setResults] = useState(
    sampleCases.map((tc) => ({ ...tc, passed: null, actual: "", error: null }))
  );
  const [compileError, setCompileError] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [gradingProgress, setGradingProgress] = useState(null);
  const [isAiOpen, setIsAiOpen] = useState(false);

  const firstFailedTest = useMemo(
    () => (hasChecked ? results.find((r) => r.passed === false) || null : null),
    [hasChecked, results]
  );

  // Left sliding window state for Java Theory
  const [isTheoryDrawerOpen, setIsTheoryDrawerOpen] = useState(false);
  const [drawerTopicId, setDrawerTopicId] = useState("input");
  const [drawerSearch, setDrawerSearch] = useState("");
  const [drawerCopied, setDrawerCopied] = useState(false);

  const selectedTopic = useMemo(() => {
    return (
      JAVA_THEORY_TOPICS.find((t) => t.id === drawerTopicId) || JAVA_THEORY_TOPICS[0]
    );
  }, [drawerTopicId]);

  const filteredDrawerTopics = useMemo(() => {
    const q = drawerSearch.toLowerCase().trim();
    if (!q) return JAVA_THEORY_TOPICS;
    return JAVA_THEORY_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.brief.toLowerCase().includes(q) ||
        t.syntaxTable.some(
          (s) => s.operation.toLowerCase().includes(q) || s.syntax.toLowerCase().includes(q)
        )
    );
  }, [drawerSearch]);

  async function handleDrawerCopy(text) {
    try {
      await navigator.clipboard.writeText(text);
      setDrawerCopied(true);
      setTimeout(() => setDrawerCopied(false), 2000);
    } catch {
      // fallback
    }
  }

  if (!challenge) {
    return (
      <div className="page">
        <div className="problem-not-found">
          <AlertTriangle size={20} />
          <p>That challenge doesn't exist yet.</p>
          <Link to="/challenges">Back to Challenges</Link>
        </div>
      </div>
    );
  }

  const isAlreadyCompleted = progress.completedChallengeIds.includes(challenge.id);

  async function handleRun() {
    setIsRunning(true);
    setCompileError(null);
    const { results: newResults, compileError: err } = await runAgainstTestCases(code, sampleCases);
    setResults(newResults);
    setCompileError(err);
    setHasChecked(true);
    setIsRunning(false);
  }

  async function handleSubmit() {
    setIsSubmitting(true);
    setCompileError(null);
    setGradingProgress({ graded: 0, total: challenge.testCases.length });

    const { results: newResults, compileError: err } = await runAgainstTestCases(
      code,
      challenge.testCases,
      {
        onProgress: (graded, total) => setGradingProgress({ graded, total }),
      }
    );

    setResults(newResults);
    setCompileError(err);
    setHasChecked(true);
    setIsSubmitting(false);
    setGradingProgress(null);

    if (err) return;

    const passedCount = newResults.filter((r) => r.passed).length;
    completeChallenge(challenge, { passedCount, totalCount: newResults.length });
    navigate(`/result/${challenge.slug}`, {
      state: { passedCount, totalCount: newResults.length },
    });
  }

  function handleReset() {
    setCode(challenge.starterCode);
    setResults(sampleCases.map((tc) => ({ ...tc, passed: null, actual: "", error: null })));
    setCompileError(null);
    setHasChecked(false);
    setGradingProgress(null);
  }

  return (
    <div className="page problem-page">
      {/* Sliding Window on Left Side (Theory Drawer) */}
      {isTheoryDrawerOpen && (
        <div
          className="theory-drawer-backdrop"
          onClick={() => setIsTheoryDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`theory-sliding-drawer ${isTheoryDrawerOpen ? "open" : ""}`}
        aria-label="Java Theory sliding panel"
      >
        <div className="theory-drawer-inner">
          {/* Drawer Header */}
          <div className="theory-drawer-header">
            <div className="theory-drawer-title-group">
              <BookOpen size={18} className="theory-drawer-icon" />
              <div>
                <h3 className="theory-drawer-title">Java Theory</h3>
                <span className="theory-drawer-subtitle">Quick Reference</span>
              </div>
            </div>
            <div className="theory-drawer-actions">
              <Link
                to="/theory"
                target="_blank"
                rel="noreferrer"
                className="theory-drawer-action-btn"
                title="Open full theory page in new tab"
              >
                <ExternalLink size={15} />
              </Link>
              <button
                type="button"
                className="theory-drawer-action-btn"
                onClick={() => setIsTheoryDrawerOpen(false)}
                title="Close sliding window"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Search inside sliding drawer */}
          <div className="theory-drawer-search">
            <Search size={14} className="theory-drawer-search-icon" />
            <input
              type="text"
              placeholder="Search methods (e.g. nextInt, poll, HashMap)..."
              value={drawerSearch}
              onChange={(e) => setDrawerSearch(e.target.value)}
              className="theory-drawer-search-input"
            />
            {drawerSearch && (
              <button
                type="button"
                className="theory-drawer-search-clear"
                onClick={() => setDrawerSearch("")}
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Topic selector pills inside drawer */}
          <div className="theory-drawer-topic-list">
            {filteredDrawerTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                className={`theory-drawer-topic-btn ${drawerTopicId === topic.id ? "active" : ""}`}
                onClick={() => setDrawerTopicId(topic.id)}
              >
                <span>{topic.title}</span>
                <span className="theory-drawer-topic-badge">{topic.badge}</span>
              </button>
            ))}
          </div>

          {/* Active Topic Details */}
          {selectedTopic && (
            <div className="theory-drawer-detail">
              <div className="theory-drawer-detail-header">
                <div>
                  <h4 className="theory-drawer-detail-title">{selectedTopic.title}</h4>
                  <span className="theory-drawer-detail-category">
                    {selectedTopic.category} • {selectedTopic.badge}
                  </span>
                </div>
              </div>

              <p className="theory-drawer-detail-brief">{selectedTopic.brief}</p>

              {/* Gotcha Callout */}
              {selectedTopic.gotcha && (
                <div className="theory-drawer-gotcha">
                  <Lightbulb size={15} className="theory-drawer-gotcha-icon" />
                  <div>
                    <span className="theory-drawer-gotcha-label">Pro Tip: </span>
                    <span className="theory-drawer-gotcha-text">{selectedTopic.gotcha}</span>
                  </div>
                </div>
              )}

              {/* Syntax Table */}
              <div className="theory-drawer-section">
                <div className="theory-drawer-section-title">
                  <Table size={14} />
                  <span>Key Syntax & Operations</span>
                </div>
                <div className="theory-drawer-table-wrapper">
                  <table className="theory-drawer-table">
                    <tbody>
                      {selectedTopic.syntaxTable.map((s, idx) => (
                        <tr key={idx}>
                          <td className="theory-drawer-table-op">{s.operation}</td>
                          <td className="theory-drawer-table-code">
                            <code>{s.syntax}</code>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Runnable Example */}
              <div className="theory-drawer-section">
                <div className="theory-drawer-section-title">
                  <Terminal size={14} />
                  <span>Example Code</span>
                  <button
                    type="button"
                    className="theory-drawer-copy-btn"
                    onClick={() => handleDrawerCopy(selectedTopic.example)}
                    title="Copy code"
                  >
                    {drawerCopied ? (
                      <>
                        <Check size={12} className="text-success" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="theory-drawer-code">
                  <code>{selectedTopic.example}</code>
                </pre>
              </div>

              {/* Output */}
              <div className="theory-drawer-section">
                <div className="theory-drawer-section-title">
                  <span className="theory-output-dot"></span>
                  <span>Console Output</span>
                </div>
                <pre className="theory-drawer-output">{selectedTopic.exampleOutput}</pre>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Top Bar */}
      <div className="problem-top-nav">
        <Link to="/challenges" className="problem-back">
          <ChevronLeft size={16} />
          All challenges
        </Link>
        <div className="problem-top-actions">
          <button
            type="button"
            onClick={() => setIsAiOpen((open) => !open)}
            className={`problem-ai-link${isAiOpen ? " active" : ""}`}
            title="Toggle limited AI Mentor"
          >
            <Sparkles size={14} />
            <span>AI Mentor</span>
          </button>
          <button
            type="button"
            onClick={() => setIsTheoryDrawerOpen(true)}
            className="problem-theory-link"
            title="Open Java Theory sliding window"
          >
            <BookOpen size={14} />
            <span>Java Theory</span>
          </button>
        </div>
      </div>

      <div className="problem-layout">
        <div className="problem-panel">
          <div className="problem-panel-header">
            <Badge tone={challenge.difficulty.toLowerCase()}>{challenge.difficulty}</Badge>
            {isWeeklyChallenge && (
              <span className="problem-weekly-pill">
                <Flame size={12} /> Weekly Clash (+{weekly.bonusXp} Bonus XP)
              </span>
            )}
            {isAlreadyCompleted && <Badge tone="success">Completed</Badge>}
            <Badge tone="xp">+{challenge.xp} XP</Badge>
          </div>

          <h1 className="problem-title">{challenge.title}</h1>
          <p className="problem-description">{challenge.description}</p>

          {challenge.examples?.length > 0 && (
            <div className="problem-section">
              <h3>Example</h3>
              {challenge.examples.map((ex, i) => (
                <div className="problem-example" key={i}>
                  <div>
                    <span className="problem-example-label">Input</span>
                    <pre>{ex.input}</pre>
                  </div>
                  <div>
                    <span className="problem-example-label">Output</span>
                    <pre>{ex.output}</pre>
                  </div>
                </div>
              ))}
            </div>
          )}

          {challenge.inputFormat && (
            <div className="problem-section">
              <h3>Input format</h3>
              <p>{challenge.inputFormat}</p>
            </div>
          )}

          {challenge.outputFormat && (
            <div className="problem-section">
              <h3>Output format</h3>
              <p>{challenge.outputFormat}</p>
            </div>
          )}

          {challenge.constraints?.length > 0 && (
            <div className="problem-section">
              <h3>Constraints</h3>
              <ul className="problem-constraints">
                {challenge.constraints.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          )}

          {challenge.hint && (
            <div className="problem-section">
              <h3>Hint</h3>
              <p className="problem-hint">{challenge.hint}</p>
            </div>
          )}
        </div>

        <div className="problem-editor-panel">
          {isAiOpen && (
            <Suspense fallback={<div className="problem-ai-loading">Loading AI Mentor...</div>}>
              <AiAssistantPanel
                challenge={challenge}
                code={code}
                compileError={compileError}
                failedTest={firstFailedTest}
                onClose={() => setIsAiOpen(false)}
              />
            </Suspense>
          )}

          <CodeEditor
            code={code}
            onChange={setCode}
            onRun={handleRun}
            onSubmit={handleSubmit}
            onReset={handleReset}
            isRunning={isRunning}
            isSubmitting={isSubmitting}
          />

          {gradingProgress && (
            <p className="problem-grading-status">
              Grading {gradingProgress.graded}/{gradingProgress.total} test cases…
            </p>
          )}

          <div className="problem-tests">
            <h3 className="problem-tests-title">
              <Terminal size={16} />
              Test cases
            </h3>

            {compileError && (
              <div className="problem-compile-error">
                <strong>Compilation error</strong>
                <pre>{compileError}</pre>
              </div>
            )}

            <div className="problem-tests-list">
              {results.map((r, i) => (
                <TestCase
                  key={i}
                  index={i + 1}
                  input={r.input}
                  expected={r.expected}
                  actual={r.actual}
                  error={r.error}
                  status={!hasChecked ? "pending" : r.passed ? "passed" : "failed"}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Copy,
  Check,
  Terminal,
  Lightbulb,
  Table,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  Grid,
  List,
  Link as LinkIcon,
  Layers,
  FileText,
  Key,
  Database,
  ArrowRight,
  ArrowLeft,
  X,
} from "lucide-react";
import { JAVA_THEORY_TOPICS } from "../data/javaTheory";
import "./JavaTheory.css";

const TOPIC_ICONS = {
  input: Terminal,
  array: Grid,
  list: List,
  linkedList: LinkIcon,
  queue: Layers,
  "string-builder": FileText,
  hashmap: Key,
  hashset: Database,
};

export default function JavaTheory() {
  const [activeTopicId, setActiveTopicId] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Auto-close sidebar on smaller screens on mount
  useEffect(() => {
    if (window.innerWidth < 900) {
      setIsSidebarOpen(false);
    }
  }, []);

  const filteredTopics = useMemo(() => {
    return JAVA_THEORY_TOPICS.filter((topic) => {
      const matchesFilter = activeTopicId === "all" || topic.id === activeTopicId;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesFilter;

      const matchesSearch =
        topic.title.toLowerCase().includes(q) ||
        topic.brief.toLowerCase().includes(q) ||
        topic.badge.toLowerCase().includes(q) ||
        topic.syntaxTable.some(
          (s) => s.operation.toLowerCase().includes(q) || s.syntax.toLowerCase().includes(q)
        ) ||
        topic.example.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [activeTopicId, searchQuery]);

  const activeIndex = useMemo(() => {
    return JAVA_THEORY_TOPICS.findIndex((t) => t.id === activeTopicId);
  }, [activeTopicId]);

  const prevTopic = activeIndex > 0 ? JAVA_THEORY_TOPICS[activeIndex - 1] : null;
  const nextTopic =
    activeIndex !== -1 && activeIndex < JAVA_THEORY_TOPICS.length - 1
      ? JAVA_THEORY_TOPICS[activeIndex + 1]
      : null;

  async function handleCopy(text, id) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // fallback
    }
  }

  function handleSelectTopic(id) {
    setActiveTopicId(id);
    if (window.innerWidth < 900) {
      setIsSidebarOpen(false);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className={`theory-layout ${isSidebarOpen ? "sidebar-open" : "sidebar-collapsed"}`}>
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          className="theory-sidebar-backdrop"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sliding Window on Left Side */}
      <aside className={`theory-sliding-sidebar ${isSidebarOpen ? "open" : "collapsed"}`}>
        <div className="theory-sidebar-inner">
          {/* Sidebar Header */}
          <div className="theory-sidebar-header">
            <div className="theory-sidebar-title-group">
              <span className="theory-sidebar-title">Java Topics</span>
              <span className="theory-sidebar-count">{JAVA_THEORY_TOPICS.length}</span>
            </div>
            <button
              type="button"
              className="theory-sidebar-toggle-btn"
              onClick={() => setIsSidebarOpen(false)}
              title="Close sidebar"
              aria-label="Close sidebar"
            >
              <PanelLeftClose size={18} />
            </button>
          </div>

          {/* Search Bar inside Left Sliding Window */}
          <div className="theory-sidebar-search">
            <Search size={14} className="theory-search-icon" />
            <input
              type="text"
              placeholder="Search syntax & methods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="theory-sidebar-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="theory-sidebar-search-clear"
                onClick={() => setSearchQuery("")}
                title="Clear search"
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Topics Vertical List */}
          <nav className="theory-sidebar-nav" aria-label="Java topics list">
            <button
              type="button"
              className={`theory-nav-item ${activeTopicId === "all" ? "active" : ""}`}
              onClick={() => handleSelectTopic("all")}
            >
              <span className="theory-nav-icon">
                <Sparkles size={16} />
              </span>
              <span className="theory-nav-label">All Topics</span>
              <span className="theory-nav-badge">8</span>
            </button>

            <div className="theory-nav-divider">CORE TOPICS</div>

            {JAVA_THEORY_TOPICS.map((topic) => {
              const IconComponent = TOPIC_ICONS[topic.id] || Terminal;
              const isActive = activeTopicId === topic.id;

              return (
                <button
                  key={topic.id}
                  type="button"
                  className={`theory-nav-item ${isActive ? "active" : ""}`}
                  onClick={() => handleSelectTopic(topic.id)}
                >
                  <span className="theory-nav-icon">
                    <IconComponent size={16} />
                  </span>
                  <div className="theory-nav-text">
                    <span className="theory-nav-label">{topic.title}</span>
                    <span className="theory-nav-sub">{topic.badge}</span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="theory-content">
        {/* Top Control Bar */}
        <div className="theory-top-bar">
          <button
            type="button"
            className="theory-toggle-pill"
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            title={isSidebarOpen ? "Hide sidebar" : "Show sidebar"}
          >
            {isSidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
            <span>{isSidebarOpen ? "Hide Topics" : "Show Topics"}</span>
          </button>

          <div className="theory-breadcrumb">
            <span>Java Theory</span>
            <span className="theory-breadcrumb-sep">/</span>
            <span className="theory-breadcrumb-active">
              {activeTopicId === "all"
                ? "All Topics"
                : JAVA_THEORY_TOPICS.find((t) => t.id === activeTopicId)?.title}
            </span>
          </div>
        </div>

        {/* Hero Header */}
        <div className="theory-hero">
          <div className="theory-hero-badge">
            <Sparkles size={14} />
            <span>Java Reference</span>
          </div>
          <h1 className="theory-title">Java Core Theory</h1>
          <p className="theory-subtitle">
            Essential syntax, key methods, and runnable examples for the 8 foundational Java
            building blocks used in algorithmic problem solving.
          </p>
        </div>

        {/* Topic Cards */}
        <div className="theory-list">
          {filteredTopics.length === 0 ? (
            <div className="theory-empty-state">
              <Terminal size={36} />
              <h3>No topics found matching "{searchQuery}"</h3>
              <p>Try searching for a different keyword or select "All Topics".</p>
              <button
                type="button"
                className="theory-reset-btn"
                onClick={() => {
                  setActiveTopicId("all");
                  setSearchQuery("");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const IconComponent = TOPIC_ICONS[topic.id] || Terminal;

              return (
                <section key={topic.id} id={topic.id} className="theory-card">
                  {/* Card Header */}
                  <div className="theory-card-header">
                    <div className="theory-card-title-group">
                      <div className="theory-card-icon">
                        <IconComponent size={20} />
                      </div>
                      <div>
                        <h2 className="theory-card-title">{topic.title}</h2>
                        <span className="theory-card-category">{topic.category}</span>
                      </div>
                    </div>
                    <span className="theory-card-badge">{topic.badge}</span>
                  </div>

                  {/* Card Body */}
                  <div className="theory-card-body">
                    <p className="theory-brief">{topic.brief}</p>

                    {/* Gotcha Callout */}
                    {topic.gotcha && (
                      <div className="theory-gotcha">
                        <Lightbulb size={18} className="theory-gotcha-icon" />
                        <div>
                          <span className="theory-gotcha-label">Pro Tip: </span>
                          <span className="theory-gotcha-text">{topic.gotcha}</span>
                        </div>
                      </div>
                    )}

                    {/* Syntax Table */}
                    <div className="theory-section">
                      <div className="theory-section-header">
                        <Table size={16} />
                        <h3>Common Syntax & Key Operations</h3>
                      </div>
                      <div className="theory-table-wrapper">
                        <table className="theory-table">
                          <thead>
                            <tr>
                              <th>Operation</th>
                              <th>Syntax & Method</th>
                            </tr>
                          </thead>
                          <tbody>
                            {topic.syntaxTable.map((row, idx) => (
                              <tr key={idx}>
                                <td className="theory-op-col">{row.operation}</td>
                                <td className="theory-syntax-col">
                                  <code>{row.syntax}</code>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Runnable Example */}
                    <div className="theory-section">
                      <div className="theory-section-header">
                        <Terminal size={16} />
                        <h3>Runnable Example</h3>
                        <button
                          type="button"
                          className="theory-copy-btn"
                          onClick={() => handleCopy(topic.example, topic.id)}
                          title="Copy example code"
                        >
                          {copiedId === topic.id ? (
                            <>
                              <Check size={14} className="text-success" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="theory-code-container">
                        <pre className="theory-code-block">
                          <code>{topic.example}</code>
                        </pre>
                      </div>

                      {/* Output Preview */}
                      <div className="theory-output-container">
                        <div className="theory-output-header">
                          <span className="theory-output-dot"></span>
                          <span>Console Output</span>
                        </div>
                        <pre className="theory-output-block">{topic.exampleOutput}</pre>
                      </div>
                    </div>
                  </div>
                </section>
              );
            })
          )}
        </div>

        {/* Bottom Topic Navigation when in single topic mode */}
        {activeTopicId !== "all" && (
          <div className="theory-pagination">
            {prevTopic ? (
              <button
                type="button"
                className="theory-page-nav-btn prev"
                onClick={() => handleSelectTopic(prevTopic.id)}
              >
                <ArrowLeft size={16} />
                <div>
                  <span className="theory-page-nav-label">Previous Topic</span>
                  <span className="theory-page-nav-title">{prevTopic.title}</span>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextTopic && (
              <button
                type="button"
                className="theory-page-nav-btn next"
                onClick={() => handleSelectTopic(nextTopic.id)}
              >
                <div>
                  <span className="theory-page-nav-label">Next Topic</span>
                  <span className="theory-page-nav-title">{nextTopic.title}</span>
                </div>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

import { useState, useRef, useCallback, useEffect } from "react";

// Limit AI calls per problem so students still practice problem-solving themselves.
export const MAX_AI_ASSISTS = 3;

/**
 * Built-in local fallback used when running without a Vercel backend
 * or when GEMINI_API_KEY is not configured yet.
 */
function buildLocalFallbackReply({ mode, challenge, code, compileError, failedTest }) {
  if (mode === "error") {
    if (compileError) {
      if (/cannot find symbol/i.test(compileError)) {
        return "Compiler Tip: 'cannot find symbol' usually means a variable/method name typo or a missing import (like java.util.Arrays or java.util.HashMap). Check the line number shown in the error.";
      }
      if (/';' expected/i.test(compileError)) {
        return "Syntax Tip: You're missing a semicolon ';' or have an unclosed parenthesis/brace right before the reported line.";
      }
      if (/incompatible types/i.test(compileError)) {
        return "Type Tip: Your return value or variable type doesn't match the method signature (e.g., returning int instead of long or String).";
      }
      return `Check the compiler line number carefully: ${String(compileError).split("\n")[0]}`;
    }

    if (failedTest) {
      return `Your code ran, but for input "${failedTest.input}" it produced "${failedTest.actual || "(empty)"}" instead of "${failedTest.expected}". Trace edge cases (0, negative values, or single-element input) step by step.`;
    }

    return "Run or Submit your code first so the mentor can inspect a compiler error or failed test case.";
  }

  if (mode === "review") {
    const hasLoop = /\b(for|while)\b/.test(code);
    const hasNestedLoop = /for\s*\([^)]*\)[^{]*\{[\s\S]*\bfor\s*\(/.test(code);
    const usesMapOrSet = /\b(HashMap|HashSet|Deque|ArrayDeque)\b/.test(code);
    const complexityNote = hasNestedLoop
      ? "Your solution appears to use nested loops (~O(n^2)). Check constraints to see if a HashMap, two pointers, or sorting can reduce it."
      : hasLoop
        ? usesMapOrSet
          ? "Nice — single-pass loop with a collection structure typically runs in O(n) time."
          : "Single-loop structure looks clean (~O(n) time). Double-check boundary indices and integer overflow."
        : "Make sure you've replaced the starter stub logic before submitting.";
    return `${complexityNote} Watch constraints: ${(challenge.constraints || []).join(", ") || "standard bounds"}.`;
  }

  // Default: "hint" mode
  if (challenge.hint) {
    return `Hint: ${challenge.hint}`;
  }
  return `Focus on the ${challenge.category} pattern and verify your output format matches "${challenge.outputFormat || "expected stdout"}" exactly.`;
}

export function useAiAssistant(challenge) {
  const [reply, setReply] = useState("");
  const [source, setSource] = useState(""); // "gemini" | "built-in"
  const [activeMode, setActiveMode] = useState("hint");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [usedCount, setUsedCount] = useState(0);

  // Ref holds AbortController so we can cancel an old request if user clicks again or leaves.
  const abortRef = useRef(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const remaining = Math.max(0, MAX_AI_ASSISTS - usedCount);

  const askMentor = useCallback(
    async ({ mode, code, compileError, failedTest }) => {
      if (!challenge || usedCount >= MAX_AI_ASSISTS) return;

      // Avoid consuming a limited assist if the user clicked "Explain Error" before running code
      if (mode === "error" && !compileError && !failedTest) {
        setActiveMode("error");
        setError(null);
        setSource("built-in");
        setReply("Run or Submit your code first so the mentor can inspect a compiler error or failed test case.");
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setActiveMode(mode);
      setIsLoading(true);
      setError(null);

      const payload = {
        mode,
        problemTitle: challenge.title,
        problemDescription: challenge.description,
        code,
        compileError,
        failedTest,
      };

      try {
        // Retry once on transient network errors
        let res = null;
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            res = await fetch("/api/ai-assist", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
              signal: controller.signal,
            });
            break;
          } catch (err) {
            if (err.name === "AbortError" || attempt === 1) throw err;
          }
        }

        if (res && res.ok) {
          const data = await res.json();
          setReply(data.reply);
          setSource(data.source || "gemini");
          setUsedCount((c) => c + 1);
          return;
        }

        // Seamless fallback when running locally without Vercel serverless or without API key
        const fallbackText = buildLocalFallbackReply({
          mode,
          challenge,
          code,
          compileError,
          failedTest,
        });
        setReply(fallbackText);
        setSource("built-in");
        setUsedCount((c) => c + 1);
      } catch (err) {
        if (err.name === "AbortError") return;
        const fallbackText = buildLocalFallbackReply({
          mode,
          challenge,
          code,
          compileError,
          failedTest,
        });
        setReply(fallbackText);
        setSource("built-in");
        setUsedCount((c) => c + 1);
      } finally {
        setIsLoading(false);
      }
    },
    [challenge, usedCount]
  );

  const clearReply = useCallback(() => {
    setReply("");
    setError(null);
  }, []);

  return {
    reply,
    source,
    activeMode,
    isLoading,
    error,
    usedCount,
    remaining,
    maxAssists: MAX_AI_ASSISTS,
    askMentor,
    clearReply,
  };
}

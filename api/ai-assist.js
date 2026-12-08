// ============================================================================
// Vercel Serverless Function: /api/ai-assist
// Keeps the Gemini API key safely on the server (process.env.GEMINI_API_KEY)
// and handles limited coding-mentor requests from the frontend.
// ============================================================================

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

const MODE_INSTRUCTIONS = {
  hint: "Give a short, helpful hint (max 3-4 sentences) for the Java problem without writing the full solution.",
  error:
    "Explain the student's Java compile error or failed test case in simple terms (max 4 sentences) and point out what to fix.",
  review:
    "Briefly review the student's Java code (max 4 sentences): comment on correctness, edge cases, and Big-O time/space complexity.",
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // Let the frontend know no server key is configured so it can use the built-in fallback.
    return res.status(503).json({
      error: "AI key not configured on server.",
      fallbackAvailable: true,
    });
  }

  const { mode = "hint", problemTitle, problemDescription, code, compileError, failedTest } =
    req.body || {};

  if (!problemTitle || typeof code !== "string") {
    return res.status(400).json({ error: "Missing required problemTitle or code." });
  }

  const instruction = MODE_INSTRUCTIONS[mode] || MODE_INSTRUCTIONS.hint;
  const trimmedCode = code.slice(0, 4000);

  const prompt = [
    `You are a concise Java coding mentor for CodeClash.`,
    `Task: ${instruction}`,
    `Problem: ${problemTitle}`,
    problemDescription ? `Description: ${problemDescription.slice(0, 600)}` : "",
    `Student Java Code:\n\`\`\`java\n${trimmedCode}\n\`\`\``,
    compileError ? `Compiler Error:\n${String(compileError).slice(0, 600)}` : "",
    failedTest
      ? `Failed Test -> Input: ${failedTest.input} | Expected: ${failedTest.expected} | Actual: ${failedTest.actual || failedTest.error}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  try {
    const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 260,
        },
      }),
    });

    if (!response.ok) {
      return res.status(502).json({
        error: `AI provider returned HTTP ${response.status}.`,
        fallbackAvailable: true,
      });
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!reply) {
      return res.status(502).json({
        error: "AI returned an empty response.",
        fallbackAvailable: true,
      });
    }

    return res.status(200).json({ reply, source: "gemini" });
  } catch {
    return res.status(502).json({
      error: "Failed to reach AI service.",
      fallbackAvailable: true,
    });
  }
}

import React, { useState } from "react";
import {
  Sparkles,
  Play,
  Copy,
  Check,
  Code2,
  Bug,
  Zap,
  Shield,
  BookOpen,
  RotateCcw,
} from "lucide-react";

const SAMPLES = {
  javascript: `// Find duplicates in an array
function findDuplicates(arr) {
  let duplicates = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (i != j && arr[i] == arr[j]) {
        duplicates.push(arr[i]);
      }
    }
  }
  return duplicates;
}

console.log(findDuplicates([1, 2, 3, 2, 4, 5, 1]));`,
  python: `# Calculate average score from a list
def get_average(scores):
    total = 0
    for i in range(len(scores)):
        total = total + scores[i]
    return total / len(scores)

print(get_average([]))`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {10, 20, 30, 40};
    for (int i = 0; i <= nums.size(); i++) {
        cout << nums[i] << endl;
    }
    return 0;
}`,
  java: `public class Main {
    public static void main(String[] args) {
        String a = new String("hello");
        String b = new String("hello");
        if (a == b) {
            System.out.println("Equal");
        } else {
            System.out.println("Not Equal");
        }
    }
}`,
};

const MODES = [
  { id: "comprehensive", label: "Comprehensive", icon: Sparkles },
  { id: "bugs", label: "Bug Hunt", icon: Bug },
  { id: "performance", label: "Performance", icon: Zap },
  { id: "security", label: "Security", icon: Shield },
  { id: "readability", label: "Readability", icon: BookOpen },
];

export default function App() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(SAMPLES.javascript);
  const [mode, setMode] = useState("comprehensive");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setCode(SAMPLES[lang] || "");
  };

  const handleReview = async () => {
    if (!code.trim()) {
      setError("Please paste some code to review.");
      return;
    }
    if (!apiKey) {
      setError("Missing API key. Add VITE_GEMINI_API_KEY to your .env file and restart the server.");
      return;
    }

    setLoading(true);
    setError("");
    setReview("");

    const modeInstructions = {
      comprehensive: "Provide a complete review covering bugs, time/space complexity, best practices, and a clean refactored version.",
      bugs: "Focus strictly on finding bugs, edge cases, and logical errors, and explain how to fix each one.",
      performance: "Analyze time and space complexity (Big-O) and suggest faster, more memory-efficient optimizations.",
      security: "Audit this code for security vulnerabilities, unsafe patterns, and input validation issues.",
      readability: "Focus on naming, modularity, code cleanliness, and idiomatic style improvements.",
    };

    const prompt = `You are Code Sensei, a senior software engineer reviewing ${language} code.
Task: ${modeInstructions[mode]}

Format your response clearly with headings:
1. Summary
2. Key Issues Found
3. Suggestions & Improvements
4. Refactored Code

Code to review:
\`\`\`${language}
${code}
\`\`\``;

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error?.message || "Failed to fetch review from Gemini API.");
      }

      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      setReview(text || "No feedback returned.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyReview = () => {
    navigator.clipboard.writeText(review);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lineCount = code.split("\n").length;

  return (
    <div style={styles.page}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0d0d0f; color: #e4e4e7; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        textarea:focus, select:focus, button:focus { outline: none; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #141418; }
        ::-webkit-scrollbar-thumb { background: #2e2e36; border-radius: 4px; }
      `}</style>

      {/* Hero Section */}
      <header style={styles.hero}>
        <div style={styles.heroLeft}>
          <h1 style={styles.title}>
            Welcome to Code Sensei 🧙‍♂️
            <br />
            <span style={styles.subtitle}>Your AI Code Review Companion</span>
          </h1>
          <p style={styles.desc}>
            From syntax suggestions to architecture-level insights, Code Sensei helps you:
          </p>
          <ul style={styles.list}>
            <li>Catch bugs and logic issues early</li>
            <li>Optimize code readability and maintainability</li>
            <li>Stay aligned with coding standards and patterns</li>
            <li>Learn with contextual explanations and refactored code</li>
          </ul>
        </div>

        {/* macOS Preview Window */}
        <div style={styles.macWindow}>
          <div style={styles.macBar}>
            <span style={{ ...styles.dot, background: "#ff5f56" }} />
            <span style={{ ...styles.dot, background: "#ffbd2e" }} />
            <span style={{ ...styles.dot, background: "#27c93f" }} />
            <span style={styles.macTitle}>sensei-preview.js</span>
          </div>
          <pre style={styles.previewCode}>
            <code>
              <span style={{ color: "#6b7280" }}>// Code Sensei! | The Code Reviewer</span>
              {"\n\n"}
              <span style={{ color: "#c084fc" }}>const</span> cs = <span style={{ color: "#4ade80" }}>"JavaScript"</span>;{"\n"}
              <span style={{ color: "#c084fc" }}>const</span> csStatus = <span style={{ color: "#4ade80" }}>"Needs Review!"</span>;{"\n\n"}
              <span style={{ color: "#c084fc" }}>const</span> <span style={{ color: "#60a5fa" }}>review</span> = (status) =&gt; {"{"}{"\n"}
              {"  "}codeSensei(<span style={{ color: "#4ade80" }}>"Please help me!"</span>);{"\n"}
              {"  "}console.log(<span style={{ color: "#4ade80" }}>`Status: ${"{"}status{"}"}`</span>);{"\n"}
              {"  "}console.log(<span style={{ color: "#4ade80" }}>"Wish Fulfilled 🪄"</span>);{"\n"}
              {"};"}{"\n\n"}
              <span style={{ color: "#c084fc" }}>const</span> ans = review(<span style={{ color: "#4ade80" }}>`${"{"}cs{"}"} - ${"{"}csStatus{"}"}`</span>);
            </code>
          </pre>
        </div>
      </header>

      {/* Main Workspace */}
      <main style={styles.workspace}>
        {/* Toolbar */}
        <div style={styles.toolbar}>
          <div style={styles.toolbarGroup}>
            <Code2 size={18} color="#a1a1aa" />
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              style={styles.select}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
            </select>

            <button
              onClick={() => setCode(SAMPLES[language])}
              style={styles.ghostBtn}
              title="Reset to sample code"
            >
              <RotateCcw size={14} /> Load Example
            </button>
          </div>

          <div style={styles.modeGroup}>
            {MODES.map((m) => {
              const Icon = m.icon;
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  style={{
                    ...styles.modeBtn,
                    background: active ? "#27272a" : "transparent",
                    color: active ? "#ffffff" : "#a1a1aa",
                    borderColor: active ? "#52525b" : "#27272a",
                  }}
                >
                  <Icon size={14} /> {m.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={handleReview}
            disabled={loading}
            style={{
              ...styles.primaryBtn,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            <Play size={15} /> {loading ? "Reviewing..." : "Review Code"}
          </button>
        </div>

        {/* Split Panes */}
        <div style={styles.grid}>
          {/* Left Pane: Editor */}
          <div style={styles.panel}>
            <div style={styles.panelHeader}>
              <span>Code Editor</span>
              <span style={{ color: "#71717a", fontSize: "12px" }}>{lineCount} lines</span>
            </div>
            <div style={styles.editorWrapper}>
              <div style={styles.lineNumbers}>
                {Array.from({ length: lineCount }, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                placeholder="Paste your code here..."
                style={styles.textarea}
              />
            </div>
          </div>

          {/* Right Pane: AI Review */}
          <div style={styles.panel}>
            <div style={styles.panelHeader}>
              <span>AI Review Feedback</span>
              {review && (
                <button onClick={handleCopyReview} style={styles.ghostBtn}>
                  {copied ? <Check size={14} color="#4ade80" /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              )}
            </div>
            <div style={styles.reviewBody}>
              {error && <div style={styles.errorBox}>{error}</div>}
              {loading && (
                <div style={styles.placeholder}>
                  Analyzing your {language} code with Gemini AI...
                </div>
              )}
              {!loading && !error && !review && (
                <div style={styles.placeholder}>
                  Click <strong>Review Code</strong> to get instant feedback on bugs, performance, and best practices.
                </div>
              )}
              {review && <pre style={styles.reviewText}>{review}</pre>}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#0d0d0f", color: "#e4e4e7", padding: "32px 24px" },
  hero: {
    maxWidth: "1200px",
    margin: "0 auto 40px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "32px",
    alignItems: "center",
    background: "#141418",
    border: "1px solid #27272a",
    borderRadius: "16px",
    padding: "32px",
  },
  heroLeft: { display: "flex", flexDirection: "column", gap: "14px" },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    width: "fit-content",
    fontSize: "12px",
    color: "#c084fc",
    background: "rgba(192, 132, 252, 0.12)",
    border: "1px solid rgba(192, 132, 252, 0.3)",
    padding: "4px 10px",
    borderRadius: "999px",
  },
  title: { fontSize: "28px", fontWeight: 700, lineHeight: 1.25, color: "#fafafa" },
  subtitle: { color: "#a1a1aa", fontWeight: 500, fontSize: "22px" },
  desc: { color: "#a1a1aa", fontSize: "14px", lineHeight: 1.6 },
  list: { paddingLeft: "18px", color: "#d4d4d8", fontSize: "14px", lineHeight: 1.8 },
  macWindow: {
    background: "#0a0a0c",
    border: "1px solid #27272a",
    borderRadius: "12px",
    overflow: "hidden",
  },
  macBar: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 14px",
    background: "#18181b",
    borderBottom: "1px solid #27272a",
  },
  dot: { width: "11px", height: "11px", borderRadius: "50%", display: "inline-block" },
  macTitle: { marginLeft: "8px", fontSize: "12px", color: "#71717a", fontFamily: "monospace" },
  previewCode: {
    padding: "18px",
    fontSize: "13px",
    lineHeight: 1.6,
    fontFamily: "Consolas, Monaco, monospace",
    overflowX: "auto",
  },
  workspace: { maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "16px" },
  toolbar: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    background: "#141418",
    border: "1px solid #27272a",
    borderRadius: "12px",
    padding: "12px 16px",
  },
  toolbarGroup: { display: "flex", alignItems: "center", gap: "10px" },
  select: {
    background: "#1f1f24",
    color: "#fafafa",
    border: "1px solid #3f3f46",
    borderRadius: "8px",
    padding: "6px 10px",
    fontSize: "13px",
    cursor: "pointer",
  },
  modeGroup: { display: "flex", flexWrap: "wrap", gap: "6px" },
  modeBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    border: "1px solid #27272a",
    borderRadius: "8px",
    padding: "6px 10px",
    fontSize: "12px",
    cursor: "pointer",
  },
  ghostBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    background: "transparent",
    color: "#a1a1aa",
    border: "1px solid #27272a",
    borderRadius: "8px",
    padding: "6px 10px",
    fontSize: "12px",
    cursor: "pointer",
  },
  primaryBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "#7c3aed",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    padding: "8px 16px",
    fontSize: "13px",
    fontWeight: 600,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: "16px",
  },
  panel: {
    background: "#141418",
    border: "1px solid #27272a",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    minHeight: "460px",
    overflow: "hidden",
  },
  panelHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 16px",
    background: "#18181b",
    borderBottom: "1px solid #27272a",
    fontSize: "13px",
    fontWeight: 600,
  },
  editorWrapper: { display: "flex", flex: 1, background: "#0a0a0c" },
  lineNumbers: {
    padding: "14px 10px",
    textAlign: "right",
    color: "#52525b",
    fontFamily: "Consolas, Monaco, monospace",
    fontSize: "13px",
    lineHeight: 1.6,
    userSelect: "none",
    borderRight: "1px solid #1f1f24",
    minWidth: "40px",
  },
  textarea: {
    flex: 1,
    background: "transparent",
    color: "#e4e4e7",
    border: "none",
    padding: "14px",
    fontFamily: "Consolas, Monaco, monospace",
    fontSize: "13px",
    lineHeight: 1.6,
    resize: "none",
    minHeight: "410px",
  },
  reviewBody: { flex: 1, padding: "16px", overflowY: "auto", maxHeight: "520px" },
  placeholder: { color: "#71717a", fontSize: "14px", lineHeight: 1.6 },
  errorBox: {
    background: "rgba(239, 68, 68, 0.12)",
    border: "1px solid rgba(239, 68, 68, 0.4)",
    color: "#fca5a5",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "13px",
  },
  reviewText: {
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    fontFamily: "inherit",
    fontSize: "14px",
    lineHeight: 1.7,
    color: "#e4e4e7",
  },
};
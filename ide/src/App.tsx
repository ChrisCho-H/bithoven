// App.tsx
import { useState, useCallback, useEffect } from "react";
import * as bithoven from "bithoven";
import CodeMirror from "@uiw/react-codemirror";
import { categories, examples, type Example } from "./examples";
import { customKeywordHighlighting } from "./pretty";
import "./App.css";

// Constants
const EDITOR_HEIGHT = "400px";

const DOCS_URL = "https://bithoven-lang.github.io/bithoven/docs/";
const READY_MESSAGE = 'Click "Compile" to see the Bitcoin Script.';

const defaultExample = examples.find((ex) => ex.id === "htlc")!; // htlc is guaranteed to exist in example/examples.json

function App() {
  const [selectedExample, setSelectedExample] = useState(defaultExample);
  const [code, setCode] = useState<string>(defaultExample.code);
  const [output, setOutput] = useState<string>(READY_MESSAGE);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showExampleSelector, setShowExampleSelector] = useState(false);

  // Load example from URL parameter on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const exampleId = params.get("example");
    if (exampleId) {
      const example = examples.find((ex) => ex.id === exampleId);
      if (example) {
        setSelectedExample(example);
        setCode(example.code);
      } else {
        console.warn(
          `Unknown example ID in URL query parameter: "${exampleId}". Falling back to default example.`
        );
        setOutput(
          'The requested example could not be found. Showing the default HTLC example instead.'
        );
      }
    }
  }, []);

  // Handle browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const exampleId = params.get("example");
      if (exampleId) {
        const example = examples.find((ex) => ex.id === exampleId);
        if (example) {
          setSelectedExample(example);
          setCode(example.code);
          setOutput(READY_MESSAGE);
        }
      } else {
        // No example parameter, reset to default
        setSelectedExample(defaultExample);
        setCode(defaultExample.code);
        setOutput(READY_MESSAGE);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleExampleSelect = (example: Example) => {
    setSelectedExample(example);
    setCode(example.code);
    setShowExampleSelector(false);
    setOutput(READY_MESSAGE);
    // Update URL without reloading
    const url = new URL(window.location.href);
    url.searchParams.set("example", example.id);
    window.history.pushState({}, "", url);
  };

  const getDifficultyColor = (difficulty: Example["difficulty"]) => {
    switch (difficulty) {
      case "beginner":
        return "#10b981";
      case "intermediate":
        return "#f59e0b";
      case "advanced":
        return "#ef4444";
      case "expert":
        return "#8b5cf6";
      default:
        return "#6b7280";
    }
  };

  const handleCompile = useCallback(async () => {
    setIsLoading(true);
    setOutput("Compiling...");

    try {
      const compiled = bithoven.compile_program(code).to_object();
      setOutput(
        `✅ Compilation Successful!\n\n${JSON.stringify(compiled, null, 2)}`
      );
    } catch (error) {
      console.error("Execution error:", error);
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      setOutput(`❌ Compilation Error:\n\n${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [code]);

  return (
    <div className="ideContainer">
      <header className="header">
        <h1>₿ithoven Web IDE 🎼 💻 </h1>

        <div className="header-controls">
          <span className="onlineBadge">Online</span>

          {/* Documentation Link */}
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="githubLink"
            aria-label="View documentation"
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            <span>Docs</span>
          </a>

          {/* GitHub Link */}
          <a
            href="https://github.com/ChrisCho-H/bithoven"
            target="_blank"
            rel="noopener noreferrer"
            className="githubLink"
            aria-label="View source on GitHub"
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
            <span>GitHub</span>
          </a>
        </div>
      </header>

      <main>
        {/* Example Selector */}
        <div className="exampleSelectorSection">
          <div className="exampleSelectorHeader">
            <div>
              {selectedExample.icon} {selectedExample.title}
            </div>
            <button
              className="exampleDropdownButton"
              onClick={() => setShowExampleSelector(!showExampleSelector)}
              aria-expanded={showExampleSelector}
              aria-label="Toggle example selector"
            >
              {showExampleSelector ? "▲ Hide Examples" : "▼ Browse Examples"}
            </button>
          </div>

          <p className="exampleDescription">
            <span
              className="difficultyBadge"
              style={{ backgroundColor: getDifficultyColor(selectedExample.difficulty) }}
            >
              {selectedExample.difficulty.toUpperCase()}
            </span>
            <span>
              {selectedExample.summary}{" "}
              <a
                href={`${DOCS_URL}contracts/${selectedExample.page}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                How it works and how to spend it
              </a>
            </span>
          </p>

          {showExampleSelector && (
            <div className="exampleList">
              {categories.map((category) => (
                <section key={category}>
                  <h2 className="exampleCategory">{category}</h2>
                  <div className="exampleGrid">
                    {examples
                      .filter((example) => example.category === category)
                      .map((example) => (
                        <button
                          key={example.id}
                          className={`exampleCard ${
                            selectedExample.id === example.id ? "selected" : ""
                          }`}
                          onClick={() => handleExampleSelect(example)}
                          aria-label={`Select example: ${example.title}`}
                          aria-pressed={selectedExample.id === example.id}
                        >
                          <div className="exampleIcon">{example.icon}</div>
                          <div className="exampleInfo">
                            <div className="exampleName">{example.title}</div>
                            <div className="exampleDesc">{example.summary}</div>
                            <span
                              className="difficultyBadgeSmall"
                              style={{
                                backgroundColor: getDifficultyColor(
                                  example.difficulty
                                ),
                              }}
                            >
                              {example.difficulty}
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>

        <div className="editorSection">
          <label htmlFor="codemirror-editor">Code Editor</label>
          <CodeMirror
            id="codemirror-editor"
            value={code}
            height={EDITOR_HEIGHT}
            theme="dark"
            extensions={[customKeywordHighlighting]}
            onChange={(value) => setCode(value)}
          />
        </div>

        <button
          className="compileButton"
          onClick={handleCompile}
          disabled={isLoading}
        >
          {isLoading ? "Compiling..." : "▶ Compile"}
        </button>

        <div className="outputSection">
          <label htmlFor="output">Output</label>
          <pre id="output" className="output">
            {output}
          </pre>
        </div>
      </main>
    </div>
  );
}

export default App;

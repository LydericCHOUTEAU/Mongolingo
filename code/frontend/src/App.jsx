import { useEffect, useMemo, useState } from "react";
import { api } from "./api";

function pretty(value) {
  return JSON.stringify(value, null, 2);
}

function parseQcmPrompt(prompt) {
  const normalized = String(prompt || "").replace(/\s+/g, " ").trim();
  const optionRegex = /([ABCD])\)\s*([^]*?)(?=\s+[ABCD]\)\s*|$)/g;
  const options = [];
  let match = optionRegex.exec(normalized);

  while (match) {
    options.push({ key: match[1], text: match[2].trim() });
    match = optionRegex.exec(normalized);
  }

  const firstOption = normalized.search(/\bA\)\s*/);
  const question = firstOption >= 0 ? normalized.slice(0, firstOption).trim() : normalized;

  return {
    question,
    options
  };
}

function QuizView({ quizzes, onRefresh }) {
  const [currentId, setCurrentId] = useState(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [solutionResult, setSolutionResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentId && quizzes.length > 0) {
      setCurrentId(quizzes[0].id);
    }
  }, [quizzes, currentId]);

  const currentQuiz = useMemo(
    () => quizzes.find((q) => q.id === currentId) || null,
    [quizzes, currentId]
  );

  const solvedCount = quizzes.filter((q) => q._localSolved).length;

  async function check() {
    if (!currentQuiz) return;
    setError("");
    try {
      const result = await api.checkAnswer(currentQuiz.id, answer);
      setFeedback(result);
      if (result.isCorrect) {
        currentQuiz._localSolved = true;
        onRefresh();
      }
    } catch (err) {
      setError(err.message);
    }
  }

  async function runSolution() {
    if (!currentQuiz) return;
    setError("");
    try {
      const result = await api.runSolution(currentQuiz.id);
      setSolutionResult(result);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>⚔️ ARENA DE REQUETES</h2>
        <div className="badge">🏆 {solvedCount}/{quizzes.length} VICTOIRES</div>
      </div>

      <div className="quiz-layout">
        <aside className="quiz-list">
          {quizzes.map((quiz, index) => (
            <button
              key={quiz.id}
              className={`quiz-item ${quiz.id === currentId ? "active" : ""}`}
              onClick={() => {
                setCurrentId(quiz.id);
                setFeedback(null);
                setSolutionResult(null);
              }}
            >
              <span>#{index}</span>
              <strong>{quiz.title}</strong>
              <em>{quiz.level}</em>
            </button>
          ))}
        </aside>

        <div className="quiz-main">
          {currentQuiz && (
            <>
              <h3>🎯 {currentQuiz.prompt}</h3>
              <p className="hint">Entrez votre requete Mongo shell pour defendre votre arene!</p>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={5}
                placeholder="db.collection.find({ ... })"
              />

              <div className="actions">
                <button onClick={check}>⚡ VERIFIER</button>
                <button onClick={runSolution} className="secondary">
                  👁️ MONTRER LA SOLUTION
                </button>
              </div>

              {feedback && (
                <div className={`feedback ${feedback.isCorrect ? "ok" : "ko"}`}>
                  <p>
                    {feedback.isCorrect ? "✅ VICTOIRE!" : "❌ DEFAITE"}
                  </p>
                  <p><strong>Requete attendue:</strong> {feedback.expected}</p>
                  <p><strong>💡 Conseil:</strong> {feedback.explanation}</p>
                </div>
              )}

              {solutionResult && (
                <div className="result">
                  <p><strong>🎲 Resultats:</strong> {solutionResult.count} lignes</p>
                  <pre>{pretty(solutionResult.rows)}</pre>
                </div>
              )}
            </>
          )}

          {error && <p className="error">⚠️ {error}</p>}
        </div>
      </div>
    </section>
  );
}

function AdminView() {
  const [schemas, setSchemas] = useState([]);
  const [output, setOutput] = useState("");
  const [customQuery, setCustomQuery] = useState(
    pretty({
      collection: "users",
      operation: "find",
      args: {
        filter: {},
        limit: 5
      }
    })
  );
  const [error, setError] = useState("");

  async function loadSchemas() {
    setError("");
    try {
      const result = await api.schemas();
      setSchemas(result);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadSchemas();
  }, []);

  async function runAction(action) {
    setError("");
    try {
      const result = await action();
      setOutput(pretty(result));
      await loadSchemas();
    } catch (err) {
      setError(err.message);
    }
  }

  async function runCustomQuery() {
    setError("");
    try {
      const payload = JSON.parse(customQuery);
      const result = await api.runQuery(payload);
      setOutput(pretty(result));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>📦 PARAMETRES MONGODB</h2>
      </div>

      <div className="actions">
        <button onClick={() => runAction(api.importDemoJson)}>📥 Charger Demo JSON</button>
        <button onClick={() => runAction(api.importDemoBson)} className="secondary">📥 Charger Demo BSON</button>
        <button onClick={() => runAction(api.backupJson)}>💾 Sauvegarde JSON</button>
        <button onClick={() => runAction(api.backupBson)} className="secondary">💾 Sauvegarde BSON</button>
      </div>

      <div className="admin-grid">
        <div>
          <h3>📋 Schemas des Collections</h3>
          {schemas.map((entry) => (
            <details key={entry.file} className="schema-card">
              <summary>📄 {entry.file}</summary>
              <pre>{pretty(entry.schema)}</pre>
            </details>
          ))}
        </div>

        <div>
          <h3>🔥 Executer une Requete Custom</h3>
          <p style={{ color: '#b0c4de', fontSize: '0.9rem' }}>Mode lecture seule</p>
          <textarea rows={10} value={customQuery} onChange={(e) => setCustomQuery(e.target.value)} />
          <div className="actions">
            <button onClick={runCustomQuery}>⚡ EXECUTER</button>
          </div>
        </div>
      </div>

      <h3>📊 Sortie API</h3>
      <pre className="output">{output || "Aucune sortie pour le moment."}</pre>
      {error && <p className="error">⚠️ {error}</p>}
    </section>
  );
}

function QcmView({ quizzes, onRefresh }) {
  const [currentId, setCurrentId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentId && quizzes.length > 0) {
      setCurrentId(quizzes[0].id);
    }
  }, [quizzes, currentId]);

  const currentQuiz = useMemo(
    () => quizzes.find((q) => q.id === currentId) || null,
    [quizzes, currentId]
  );

  const solvedCount = quizzes.filter((q) => q._localSolved).length;
  const parsed = currentQuiz ? parseQcmPrompt(currentQuiz.prompt) : { question: "", options: [] };

  async function chooseAnswer(answer) {
    if (!currentQuiz) return;
    setSelectedAnswer(answer);
    setError("");
    try {
      const result = await api.checkAnswer(currentQuiz.id, answer);
      setFeedback(result);
      if (result.isCorrect) {
        currentQuiz._localSolved = true;
        onRefresh();
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>🧠 QCM FONDAMENTAUX</h2>
        <div className="badge">✅ {solvedCount}/{quizzes.length}</div>
      </div>

      <div className="quiz-layout">
        <aside className="quiz-list">
          {quizzes.map((quiz, index) => (
            <button
              key={quiz.id}
              className={`quiz-item ${quiz.id === currentId ? "active" : ""}`}
              onClick={() => {
                setCurrentId(quiz.id);
                setFeedback(null);
                setSelectedAnswer("");
              }}
            >
              <span>#{index}</span>
              <strong>{quiz.title}</strong>
              <em>{quiz.level}</em>
            </button>
          ))}
        </aside>

        <div className="quiz-main">
          {currentQuiz && (
            <>
              <h3>{parsed.question || currentQuiz.prompt}</h3>
              <p className="hint">Choisis une reponse parmi les propositions.</p>

              <div className="qcm-options">
                {parsed.options.map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    className={`qcm-option ${selectedAnswer === option.key ? "selected" : ""}`}
                    onClick={() => chooseAnswer(option.key)}
                  >
                    <span className="qcm-key">{option.key}</span>
                    <span>{option.text}</span>
                  </button>
                ))}
              </div>

              {feedback && (
                <div className={`feedback ${feedback.isCorrect ? "ok" : "ko"}`}>
                  <p>{feedback.isCorrect ? "✅ Bonne reponse" : "❌ Mauvaise reponse"}</p>
                  <p><strong>Reponse attendue:</strong> {feedback.expected}</p>
                  <p><strong>Explication:</strong> {feedback.explanation}</p>
                </div>
              )}
            </>
          )}

          {error && <p className="error">⚠️ {error}</p>}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [view, setView] = useState("quiz");
  const [quizzes, setQuizzes] = useState([]);
  const [status, setStatus] = useState("⏳ Connexion en cours...");

  const queryQuizzes = useMemo(
    () => quizzes.filter((quiz) => quiz.level !== "qcm-fondamentaux"),
    [quizzes]
  );

  const qcmQuizzes = useMemo(
    () => quizzes.filter((quiz) => quiz.level === "qcm-fondamentaux"),
    [quizzes]
  );

  async function refreshQuizzes() {
    const data = await api.quizzes();
    setQuizzes(data);
  }

  useEffect(() => {
    async function init() {
      try {
        await api.health();
        setStatus("✅ API CONNECTEE");
        await refreshQuizzes();
      } catch (err) {
        setStatus(`❌ API INDISPONIBLE: ${err.message}`);
      }
    }

    init();
  }, []);

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="kicker">🏰 Arene MongoDB Royale</p>
          <h1 className="hero-title">
            <img src="/assets/golem-logo.webp" alt="Golem" className="hero-golem" />
            <span>MONGOLINGO</span>
          </h1>
          <p>
            Entrainez-vous sur 30 requetes MongoDB, de simple a extreme! 
            Progressez d'elixir blanc jusqu'aux legendaires avec explications et execution en temps reel.
          </p>
        </div>
        <div className="status">{status}</div>
      </header>

      <nav className="tabs">
        <button className={view === "quiz" ? "active" : ""} onClick={() => setView("quiz")}>🎮 ARENA</button>
        <button className={view === "qcm" ? "active" : ""} onClick={() => setView("qcm")}>🧩 QCM</button>
        <button className={view === "admin" ? "active" : ""} onClick={() => setView("admin")}>⚙️ PARAMETRES</button>
      </nav>

      {view === "quiz" && <QuizView quizzes={queryQuizzes} onRefresh={() => setQuizzes([...quizzes])} />}
      {view === "qcm" && <QcmView quizzes={qcmQuizzes} onRefresh={() => setQuizzes([...quizzes])} />}
      {view === "admin" && <AdminView />}
    </div>
  );
}

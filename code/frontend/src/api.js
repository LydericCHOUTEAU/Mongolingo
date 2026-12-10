const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function callApi(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.error || "Request failed");
  }

  return body;
}

export const api = {
  health: () => callApi("/health"),
  quizzes: () => callApi("/quiz"),
  quizById: (id) => callApi(`/quiz/${id}`),
  checkAnswer: (id, answer) =>
    callApi(`/quiz/${id}/check`, {
      method: "POST",
      body: JSON.stringify({ answer })
    }),
  runSolution: (id) =>
    callApi(`/quiz/${id}/run-solution`, {
      method: "POST"
    }),
  runQuery: (payload) =>
    callApi("/run-query", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  schemas: () => callApi("/schemas"),
  importDemoJson: () => callApi("/import/demo", { method: "POST" }),
  importDemoBson: () => callApi("/import/bson", { method: "POST" }),
  backupJson: () => callApi("/backup/json", { method: "POST" }),
  backupBson: () => callApi("/backup/bson", { method: "POST" })
};

import { useState, useEffect, useCallback, createContext, useContext } from "react";

const API = "https://devboard-iflx.onrender.com/api";

// ─── Auth Context ────────────────────────────────────────────────────────────
const AuthCtx = createContext(null);
const useAuth = () => useContext(AuthCtx);

function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("db_token") || null);
  const [user, setUser] = useState(null);

  const apiFetch = useCallback(async (path, opts = {}) => {
    const headers = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    const res = await fetch(`${API}${path}`, { ...opts, headers: { ...headers, ...opts.headers } });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Request failed");
    return data;
  }, [token]);

  useEffect(() => {
    if (token) {
      apiFetch("/auth/me").then(setUser).catch(() => { setToken(null); localStorage.removeItem("db_token"); });
    }
  }, [token, apiFetch]);

  const login = async (email, password) => {
    const { token: t } = await apiFetch("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    localStorage.setItem("db_token", t); setToken(t);
  };
  const register = async (name, email, password) => {
    const { token: t } = await apiFetch("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
    localStorage.setItem("db_token", t); setToken(t);
  };
  const logout = () => { setToken(null); setUser(null); localStorage.removeItem("db_token"); };

  return <AuthCtx.Provider value={{ token, user, login, register, logout, apiFetch }}>{children}</AuthCtx.Provider>;
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const S = {
  app: { minHeight: "100vh", background: "var(--color-background-tertiary)", fontFamily: "var(--font-sans)", color: "var(--color-text-primary)" },
  nav: { background: "var(--color-background-primary)", borderBottom: "0.5px solid var(--color-border-tertiary)", padding: "0 2rem", display: "flex", alignItems: "center", height: 56, gap: 8 },
  navBrand: { fontWeight: 500, fontSize: 18, marginRight: "auto", letterSpacing: "-0.5px" },
  navDot: { width: 8, height: 8, borderRadius: "50%", background: "#1D9E75", display: "inline-block", marginRight: 6 },
  navTab: (active) => ({ background: active ? "var(--color-background-secondary)" : "transparent", border: "0.5px solid " + (active ? "var(--color-border-secondary)" : "transparent"), borderRadius: "var(--border-radius-md)", padding: "6px 14px", fontSize: 13, fontWeight: active ? 500 : 400, cursor: "pointer", color: active ? "var(--color-text-primary)" : "var(--color-text-secondary)", transition: "all 0.15s" }),
  logoutBtn: { background: "transparent", border: "0.5px solid var(--color-border-secondary)", borderRadius: "var(--border-radius-md)", padding: "6px 12px", fontSize: 13, cursor: "pointer", color: "var(--color-text-secondary)", marginLeft: 8 },
  main: { maxWidth: 1100, margin: "0 auto", padding: "2rem 1.5rem" },
  card: { background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem" },
  grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 },
  grid4: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 },
  metricCard: { background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)", padding: "1rem", textAlign: "center" },
  metricLabel: { fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 4 },
  metricValue: { fontSize: 28, fontWeight: 500 },
  h2: { fontSize: 18, fontWeight: 500, marginBottom: "1rem" },
  h3: { fontSize: 16, fontWeight: 500, marginBottom: "0.75rem" },
  input: { width: "100%", boxSizing: "border-box" },
  select: { width: "100%", boxSizing: "border-box" },
  row: { display: "flex", gap: 8, alignItems: "center" },
  flexEnd: { display: "flex", justifyContent: "flex-end", gap: 8 },
  badge: (type) => {
    const map = { high: ["#FAECE7", "#D85A30"], medium: ["#FAEEDA", "#BA7517"], low: ["#EAF3DE", "#3B6D11"], pending: ["#E6F1FB", "#185FA5"], completed: ["#E1F5EE", "#0F6E56"] };
    const [bg, color] = map[type] || ["var(--color-background-secondary)", "var(--color-text-secondary)"];
    return { background: bg, color, fontSize: 11, padding: "3px 8px", borderRadius: "var(--border-radius-md)", fontWeight: 500, textTransform: "capitalize", whiteSpace: "nowrap" };
  },
  taskRow: { display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" },
  taskTitle: (done) => ({ flex: 1, fontSize: 14, textDecoration: done ? "line-through" : "none", color: done ? "var(--color-text-secondary)" : "var(--color-text-primary)" }),
  iconBtn: { background: "transparent", border: "none", cursor: "pointer", color: "var(--color-text-secondary)", fontSize: 14, padding: "4px 6px", borderRadius: "var(--border-radius-md)", display: "inline-flex", alignItems: "center" },
  danger: { color: "#D85A30" },
  tag: { fontSize: 11, background: "var(--color-background-secondary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-md)", padding: "2px 7px", color: "var(--color-text-secondary)" },
  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  addBtn: { background: "#1D9E75", color: "#fff", border: "none", borderRadius: "var(--border-radius-md)", padding: "8px 16px", fontWeight: 500, fontSize: 13, cursor: "pointer" },
  cancelBtn: { background: "transparent", border: "0.5px solid var(--color-border-secondary)", borderRadius: "var(--border-radius-md)", padding: "7px 14px", fontSize: 13, cursor: "pointer", color: "var(--color-text-secondary)" },
  saveBtn: { background: "#1D9E75", color: "#fff", border: "none", borderRadius: "var(--border-radius-md)", padding: "7px 16px", fontSize: 13, fontWeight: 500, cursor: "pointer" },
  deleteBtn: { background: "transparent", border: "0.5px solid #D85A30", borderRadius: "var(--border-radius-md)", padding: "7px 12px", fontSize: 13, color: "#D85A30", cursor: "pointer" },
  pagination: { display: "flex", justifyContent: "center", gap: 8, marginTop: "1rem" },
  pgBtn: (active) => ({ background: active ? "#1D9E75" : "transparent", color: active ? "#fff" : "var(--color-text-secondary)", border: "0.5px solid " + (active ? "#1D9E75" : "var(--color-border-secondary)"), borderRadius: "var(--border-radius-md)", padding: "5px 12px", fontSize: 13, cursor: "pointer" }),
  emptyState: { textAlign: "center", padding: "3rem 1rem", color: "var(--color-text-secondary)", fontSize: 14 },
  formGroup: { marginBottom: "1rem" },
  label: { display: "block", fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 6 },
  error: { background: "#FAECE7", color: "#993C1D", border: "0.5px solid #D85A30", borderRadius: "var(--border-radius-md)", padding: "10px 14px", fontSize: 13, marginBottom: "1rem" },
  success: { background: "#E1F5EE", color: "#085041", border: "0.5px solid #1D9E75", borderRadius: "var(--border-radius-md)", padding: "10px 14px", fontSize: 13, marginBottom: "1rem" },
  modal: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" },
  modalBox: { background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-secondary)", borderRadius: "var(--border-radius-lg)", padding: "1.5rem", width: "100%", maxWidth: 440 },
  checkDone: { width: 18, height: 18, accentColor: "#1D9E75", cursor: "pointer", flexShrink: 0 },
  authWrap: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--color-background-tertiary)", padding: "1rem" },
  authCard: { background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", padding: "2rem", width: "100%", maxWidth: 400 },
  authTitle: { fontSize: 22, fontWeight: 500, marginBottom: 4 },
  authSub: { fontSize: 13, color: "var(--color-text-secondary)", marginBottom: "1.5rem" },
  authSwitch: { textAlign: "center", marginTop: "1.5rem", fontSize: 13, color: "var(--color-text-secondary)" },
  authLink: { color: "#1D9E75", cursor: "pointer", textDecoration: "underline", background: "none", border: "none", fontSize: 13 },
  fullBtn: { width: "100%", background: "#1D9E75", color: "#fff", border: "none", borderRadius: "var(--border-radius-md)", padding: "10px", fontWeight: 500, fontSize: 14, cursor: "pointer", marginTop: 8 },
};

// ─── Auth Page ────────────────────────────────────────────────────────────────
function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async (e) => {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      if (mode === "login") await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
    } catch (e) { setErr(e.message); }
    setLoading(false);
  };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div style={S.authWrap}>
      <div style={S.authCard}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1.5rem" }}>
          <span style={S.navDot} />
          <span style={{ fontWeight: 500, fontSize: 16 }}>DevBoard</span>
        </div>
        <h1 style={S.authTitle}>{mode === "login" ? "Welcome back" : "Create account"}</h1>
        <p style={S.authSub}>{mode === "login" ? "Sign in to your workspace" : "Start managing your tasks and goals"}</p>
        {err && <div style={S.error}>{err}</div>}
        <form onSubmit={handle}>
          {mode === "register" && (
            <div style={S.formGroup}>
              <label style={S.label}>Name</label>
              <input style={S.input} placeholder="Your name" value={form.name} onChange={set("name")} required />
            </div>
          )}
          <div style={S.formGroup}>
            <label style={S.label}>Email</label>
            <input style={S.input} type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} required />
          </div>
          <div style={S.formGroup}>
            <label style={S.label}>Password</label>
            <input style={S.input} type="password" placeholder="••••••••" value={form.password} onChange={set("password")} required minLength={6} />
          </div>
          <button style={S.fullBtn} type="submit" disabled={loading}>{loading ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
        </form>
        <div style={S.authSwitch}>
          {mode === "login" ? <>No account? <button style={S.authLink} onClick={() => setMode("register")}>Register</button></> : <>Have an account? <button style={S.authLink} onClick={() => setMode("login")}>Sign in</button></>}
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard() {
  const { apiFetch, user } = useAuth();
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    apiFetch("/dashboard").then(setStats).catch(() => {});
    apiFetch("/tasks?page=1").then(setTasks).catch(() => {});
    apiFetch("/goals").then(setGoals).catch(() => {});
  }, [apiFetch]);

  const recentTasks = tasks.slice(0, 5);
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const highPriority = tasks.filter((t) => t.priority === "high" && t.status === "pending").length;

  return (
    <div>
      <div style={S.pageHeader}>
        <div>
          <h2 style={{ ...S.h2, marginBottom: 2 }}>Good day, {user?.name?.split(" ")[0] || "Dev"} 👋</h2>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: 0 }}>Here's your workspace overview</p>
        </div>
      </div>

      <div style={{ ...S.grid4, marginBottom: "1.5rem" }}>
        {[
          { label: "Total tasks", value: stats?.totalTasks ?? tasks.length },
          { label: "Completed", value: completedCount },
          { label: "High priority", value: highPriority },
          { label: "Goals", value: goals.length },
        ].map((m) => (
          <div key={m.label} style={S.metricCard}>
            <div style={S.metricLabel}>{m.label}</div>
            <div style={S.metricValue}>{m.value}</div>
          </div>
        ))}
      </div>

      <div style={S.grid2}>
        <div style={S.card}>
          <h3 style={S.h3}>Recent tasks</h3>
          {recentTasks.length === 0 ? <p style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>No tasks yet. Create one!</p> : recentTasks.map((t) => (
            <div key={t._id} style={{ ...S.taskRow, gap: 8 }}>
              <span style={{ ...S.taskTitle(t.status === "completed"), fontSize: 13 }}>{t.title}</span>
              <span style={S.badge(t.status)}>{t.status}</span>
              <span style={S.badge(t.priority)}>{t.priority}</span>
            </div>
          ))}
        </div>

        <div style={S.card}>
          <h3 style={S.h3}>Goals</h3>
          {goals.length === 0 ? <p style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>No goals yet. Set one!</p> : goals.slice(0, 6).map((g) => (
            <div key={g._id} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "8px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
              <span style={{ color: "#1D9E75", fontWeight: 500, flexShrink: 0 }}>→</span>
              <span style={{ fontSize: 13 }}>{g.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Task Modal ───────────────────────────────────────────────────────────────
function TaskModal({ task, onClose, onSave }) {
  const { apiFetch } = useAuth();
  const isEdit = !!task?._id;
  const [form, setForm] = useState({ title: task?.title || "", priority: task?.priority || "low", status: task?.status || "pending", dueDate: task?.dueDate ? task.dueDate.slice(0, 10) : "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      if (isEdit) {
        const updated = await apiFetch(`/tasks/${task._id}`, { method: "PUT", body: JSON.stringify(form) });
        onSave(updated, "update");
      } else {
        const created = await apiFetch("/tasks", { method: "POST", body: JSON.stringify(form) });
        onSave(created, "create");
      }
      onClose();
    } catch (e) { setErr(e.message); }
    setLoading(false);
  };

  return (
    <div style={S.modal} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={S.modalBox}>
        <h3 style={{ ...S.h3, marginBottom: "1.25rem" }}>{isEdit ? "Edit task" : "New task"}</h3>
        {err && <div style={S.error}>{err}</div>}
        <form onSubmit={handleSubmit}>
          <div style={S.formGroup}>
            <label style={S.label}>Title *</label>
            <input style={S.input} placeholder="What needs to be done?" value={form.title} onChange={set("title")} required />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: "1rem" }}>
            <div>
              <label style={S.label}>Priority</label>
              <select style={S.select} value={form.priority} onChange={set("priority")}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label style={S.label}>Status</label>
              <select style={S.select} value={form.status} onChange={set("status")}>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
          <div style={S.formGroup}>
            <label style={S.label}>Due date</label>
            <input style={S.input} type="date" value={form.dueDate} onChange={set("dueDate")} />
          </div>
          <div style={S.flexEnd}>
            <button type="button" style={S.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={S.saveBtn} disabled={loading}>{loading ? "Saving…" : "Save task"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Tasks Page ───────────────────────────────────────────────────────────────
function TasksPage() {
  const { apiFetch } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(async (p = 1) => {
    setLoading(true);
    try {
      const data = await apiFetch(`/tasks?page=${p}`);
      setTasks(data);
      setHasMore(data.length === 5);
    } catch {}
    setLoading(false);
  }, [apiFetch]);

  useEffect(() => { load(page); }, [page, load]);

  const toast = (m) => { setMsg(m); setTimeout(() => setMsg(""), 2500); };

  const handleSave = (task, type) => {
    if (type === "create") setTasks((prev) => [task, ...prev]);
    else setTasks((prev) => prev.map((t) => (t._id === task._id ? task : t)));
    toast(type === "create" ? "Task created!" : "Task updated!");
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === "pending" ? "completed" : "pending";
    try {
      const updated = await apiFetch(`/tasks/${task._id}`, { method: "PUT", body: JSON.stringify({ ...task, status: newStatus }) });
      setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
    } catch {}
  };

  const deleteTask = async (id) => {
    if (!confirm("Delete this task?")) return;
    try {
      await apiFetch(`/tasks/${id}`, { method: "DELETE" });
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast("Task deleted.");
    } catch {}
  };

  const filtered = tasks.filter((t) => filter === "all" || t.status === filter || t.priority === filter);

  const priorities = ["all", "pending", "completed", "high", "medium", "low"];

  return (
    <div>
      <div style={S.pageHeader}>
        <h2 style={{ ...S.h2, marginBottom: 0 }}>Tasks</h2>
        <button style={S.addBtn} onClick={() => { setEditTask(null); setShowModal(true); }}>+ New task</button>
      </div>

      {msg && <div style={S.success}>{msg}</div>}

      <div style={{ display: "flex", gap: 6, marginBottom: "1rem", flexWrap: "wrap" }}>
        {priorities.map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{ ...S.navTab(filter === f), textTransform: "capitalize" }}>{f}</button>
        ))}
      </div>

      <div style={S.card}>
        {loading && <p style={{ fontSize: 13, color: "var(--color-text-secondary)", padding: "1rem 0" }}>Loading…</p>}
        {!loading && filtered.length === 0 && <div style={S.emptyState}>No tasks here yet.<br />Create your first task above.</div>}
        {filtered.map((task) => (
          <div key={task._id} style={S.taskRow}>
            <input type="checkbox" style={S.checkDone} checked={task.status === "completed"} onChange={() => toggleStatus(task)} />
            <span style={S.taskTitle(task.status === "completed")}>{task.title}</span>
            <span style={S.badge(task.priority)}>{task.priority}</span>
            {task.dueDate && <span style={S.tag}>{new Date(task.dueDate).toLocaleDateString()}</span>}
            <button style={S.iconBtn} title="Edit" onClick={() => { setEditTask(task); setShowModal(true); }}>✏️</button>
            <button style={{ ...S.iconBtn, ...S.danger }} title="Delete" onClick={() => deleteTask(task._id)}>🗑</button>
          </div>
        ))}
      </div>

      <div style={S.pagination}>
        <button style={S.pgBtn(false)} disabled={page === 1} onClick={() => setPage((p) => p - 1)}>← Prev</button>
        <button style={S.pgBtn(true)} disabled>Page {page}</button>
        <button style={S.pgBtn(false)} disabled={!hasMore} onClick={() => setPage((p) => p + 1)}>Next →</button>
      </div>

      {showModal && <TaskModal task={editTask} onClose={() => setShowModal(false)} onSave={handleSave} />}
    </div>
  );
}

// ─── Goals Page ───────────────────────────────────────────────────────────────
function GoalModal({ goal, onClose, onSave }) {
  const { apiFetch } = useAuth();
  const isEdit = !!goal?._id;
  const [text, setText] = useState(goal?.text || "");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); setErr(""); setLoading(true);
    try {
      if (isEdit) {
        const updated = await apiFetch(`/goals/${goal._id}`, { method: "PUT", body: JSON.stringify({ title: text, text }) });
        onSave(updated, "update");
      } else {
        const created = await apiFetch("/goals", { method: "POST", body: JSON.stringify({ title: text, text }) });
        onSave(created, "create");
      }
      onClose();
    } catch (e) { setErr(e.message); }
    setLoading(false);
  };

  return (
    <div style={S.modal} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={S.modalBox}>
        <h3 style={{ ...S.h3, marginBottom: "1.25rem" }}>{isEdit ? "Edit goal" : "New goal"}</h3>
        {err && <div style={S.error}>{err}</div>}
        <form onSubmit={handleSubmit}>
          <div style={S.formGroup}>
            <label style={S.label}>Goal description *</label>
            <textarea style={{ ...S.input, resize: "vertical", minHeight: 80 }} placeholder="What do you want to achieve?" value={text} onChange={(e) => setText(e.target.value)} required />
          </div>
          <div style={S.flexEnd}>
            <button type="button" style={S.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={S.saveBtn} disabled={loading}>{loading ? "Saving…" : "Save goal"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function GoalsPage() {
  const { apiFetch } = useAuth();
  const [goals, setGoals] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editGoal, setEditGoal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try { const data = await apiFetch("/goals"); setGoals(data); } catch {}
    setLoading(false);
  }, [apiFetch]);

  useEffect(() => { load(); }, [load]);

  const toast = (m) => { setMsg(m); setTimeout(() => setMsg(""), 2500); };

  const handleSave = (goal, type) => {
    if (type === "create") setGoals((prev) => [...prev, goal]);
    else setGoals((prev) => prev.map((g) => (g._id === goal._id ? goal : g)));
    toast(type === "create" ? "Goal added!" : "Goal updated!");
  };

  const deleteGoal = async (id) => {
    if (!confirm("Delete this goal?")) return;
    try {
      await apiFetch(`/goals/${id}`, { method: "DELETE" });
      setGoals((prev) => prev.filter((g) => g._id !== id));
      toast("Goal deleted.");
    } catch {}
  };

  return (
    <div>
      <div style={S.pageHeader}>
        <h2 style={{ ...S.h2, marginBottom: 0 }}>Goals</h2>
        <button style={S.addBtn} onClick={() => { setEditGoal(null); setShowModal(true); }}>+ New goal</button>
      </div>

      {msg && <div style={S.success}>{msg}</div>}

      {loading && <p style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>Loading…</p>}

      {!loading && goals.length === 0 && (
        <div style={{ ...S.card, ...S.emptyState }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎯</div>
          Set your first goal and stay on track.
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
        {goals.map((goal, i) => (
          <div key={goal._id} style={{ ...S.card, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#E1F5EE", color: "#0F6E56", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: 13, flexShrink: 0 }}>{i + 1}</span>
              <p style={{ margin: 0, fontSize: 14, flex: 1, lineHeight: 1.5 }}>{goal.text}</p>
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button style={S.cancelBtn} onClick={() => { setEditGoal(goal); setShowModal(true); }}>Edit</button>
              <button style={S.deleteBtn} onClick={() => deleteGoal(goal._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && <GoalModal goal={editGoal} onClose={() => setShowModal(false)} onSave={handleSave} />}
    </div>
  );
}

// ─── Profile Page ─────────────────────────────────────────────────────────────
function ProfilePage() {
  const { user, logout } = useAuth();
  const initials = user?.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "?";

  return (
    <div style={{ maxWidth: 480 }}>
      <h2 style={S.h2}>Profile</h2>
      <div style={S.card}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: "1.5rem" }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#E1F5EE", color: "#085041", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: 18 }}>{initials}</div>
          <div>
            <div style={{ fontWeight: 500, fontSize: 16 }}>{user?.name}</div>
            <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>{user?.email}</div>
          </div>
        </div>
        <div style={{ borderTop: "0.5px solid var(--color-border-tertiary)", paddingTop: "1rem" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            {[["Name", user?.name], ["Email", user?.email], ["Role", "Developer"]].map(([k, v]) => (
              <tr key={k}>
                <td style={{ fontSize: 13, color: "var(--color-text-secondary)", padding: "8px 0" }}>{k}</td>
                <td style={{ fontSize: 13, textAlign: "right", padding: "8px 0" }}>{v}</td>
              </tr>
            ))}
          </table>
        </div>
        <div style={{ borderTop: "0.5px solid var(--color-border-tertiary)", paddingTop: "1rem", marginTop: "0.5rem" }}>
          <button onClick={logout} style={{ ...S.deleteBtn, width: "100%" }}>Sign out</button>
        </div>
      </div>
    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
const TABS = ["Dashboard", "Tasks", "Goals", "Profile"];

function AppShell() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState("Dashboard");

  return (
    <div style={S.app}>
      <nav style={S.nav}>
        <span style={S.navBrand}><span style={S.navDot} />DevBoard</span>
        {TABS.map((t) => (
          <button key={t} style={S.navTab(tab === t)} onClick={() => setTab(t)}>{t}</button>
        ))}
        <button style={S.logoutBtn} onClick={logout} title="Sign out">↩</button>
      </nav>
      <main style={S.main}>
        {tab === "Dashboard" && <Dashboard />}
        {tab === "Tasks" && <TasksPage />}
        {tab === "Goals" && <GoalsPage />}
        {tab === "Profile" && <ProfilePage />}
      </main>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function DevBoardApp() {
  return (
    <AuthProvider>
      <Inner />
    </AuthProvider>
  );
}

function Inner() {
  const { token } = useAuth();
  return token ? <AppShell /> : <AuthPage />;
}

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Inbox,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { supabase } from "../lib/supabase";
import "./Dashboard.css";

const STATUSES = ["New", "Contacted", "In Progress", "Completed"];
const PAGE_SIZE = 1000; // Supabase returns at most this many rows per request

// Older rows may be empty or differently written, e.g. "in_progress"
function statusOf(enquiry) {
  const value = String(enquiry.status || "").toLowerCase().replace(/[_-]+/g, " ");
  return STATUSES.find((status) => status.toLowerCase() === value) || "New";
}

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    : "Unknown";

async function fetchAllEnquiries() {
  const rows = [];

  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .order("id")
      .range(from, from + PAGE_SIZE - 1);

    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE_SIZE) return rows;
  }
}

function Screen({ children }) {
  return <main className="dash-screen">{children}</main>;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    const { error: failure } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (failure) {
      setLoading(false);
      setError(
        failure.status === 400
          ? "Login failed. Check your email and password."
          : "Could not sign in right now. Please try again.",
      );
    }
  };

  return (
    <Screen>
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <div className="service-icon">
          <LockKeyhole />
        </div>

        <span className="eyebrow">PRIVATE AREA</span>
        <h1>Admin Login</h1>
        <p>Sign in to manage project enquiries.</p>

        <label>
          Admin Email
          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        {error && <div className="form-status error" role="alert">{error}</div>}

        <button className="primary-button form-submit" type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Secure Login"}
        </button>

        <a className="dash-back" href="/">Back to website</a>
      </form>
    </Screen>
  );
}

function StatusBadge({ status }) {
  return (
    <span className={`dash-badge dash-badge-${status.split(" ")[0].toLowerCase()}`}>
      {status}
    </span>
  );
}

function EnquiryList({ enquiries, onOpen }) {
  return (
    <ul className="dash-list">
      {enquiries.map((item) => (
        <li key={item.id}>
          <button type="button" className="dash-row" onClick={() => onOpen(item.id)}>
            <span className="dash-row-main">
              <strong>{item.name}</strong>
              <small>{item.email}</small>
            </span>
            <span>{item.project_type || "Not specified"}</span>
            <small>{formatDate(item.created_at)}</small>
            <StatusBadge status={statusOf(item)} />
          </button>
        </li>
      ))}
    </ul>
  );
}

function EnquiryDetails({ enquiry, saving, error, onStatus, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const node = dialog.current;
    if (!node.open) node.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="dash-dialog"
      aria-labelledby="dash-dialog-title"
      onClose={onClose}
    >
      <div className="dash-dialog-head">
        <h2 id="dash-dialog-title">{enquiry.name}</h2>
        <button type="button" className="dash-close" onClick={() => dialog.current.close()} aria-label="Close">
          <X size={20} />
        </button>
      </div>

      <dl>
        <dt>Email</dt>
        <dd><a href={`mailto:${enquiry.email}`}>{enquiry.email}</a></dd>
        <dt>Phone</dt>
        <dd>
          {enquiry.phone ? <a href={`tel:${enquiry.phone}`}>{enquiry.phone}</a> : "Not provided"}
        </dd>
        <dt>Requested service</dt>
        <dd>{enquiry.project_type || "Not specified"}</dd>
        <dt>Budget</dt>
        <dd>{enquiry.budget || "Not specified"}</dd>
        <dt>Submitted</dt>
        <dd>{formatDate(enquiry.created_at)}</dd>
        <dt>Message</dt>
        <dd className="dash-message">{enquiry.message}</dd>
      </dl>

      <label className="dash-field">
        Status
        <select
          value={statusOf(enquiry)}
          disabled={saving}
          onChange={(event) => onStatus(enquiry.id, event.target.value)}
        >
          {STATUSES.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>

      <p className="dash-saving" role="status">{saving ? "Saving..." : ""}</p>
      {error && <div className="form-status error" role="alert">{error}</div>}
    </dialog>
  );
}

function Panel({ email }) {
  const [view, setView] = useState("overview");
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const load = useCallback(
    () =>
      fetchAllEnquiries()
        .then((rows) => {
          setEnquiries(rows);
          setLoadError("");
        })
        .catch(() => setLoadError("Could not load enquiries. Check your connection and try again."))
        .finally(() => setLoading(false)),
    [],
  );

  useEffect(() => {
    load();
  }, [load]);

  const refresh = () => {
    setLoading(true);
    load();
  };

  const open = (id) => {
    setSaveError("");
    setOpenId(id);
  };

  const updateStatus = async (id, status) => {
    setSaving(true);
    setSaveError("");

    const { data, error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    setSaving(false);

    if (error) {
      setSaveError("The status could not be saved. Please try again.");
      return;
    }

    setEnquiries((rows) => rows.map((row) => (row.id === id ? data : row)));
  };

  const count = (status) => enquiries.filter((item) => statusOf(item) === status).length;
  const stats = [
    ["Total enquiries", enquiries.length],
    ["New", count("New")],
    ["Contacted", count("Contacted")],
    ["In Progress", count("In Progress")],
    ["Completed", count("Completed")],
  ];

  const search = query.trim().toLowerCase();
  const results = enquiries.filter(
    (item) =>
      (filter === "All" || statusOf(item) === filter) &&
      (!search ||
        [item.name, item.email, item.phone, item.project_type, item.message].some((value) =>
          String(value || "").toLowerCase().includes(search),
        )),
  );

  const selected = enquiries.find((item) => item.id === openId);

  const navButton = (id, label, icon) => (
    <button
      type="button"
      aria-current={view === id ? "page" : undefined}
      onClick={() => setView(id)}
    >
      {icon} {label}
    </button>
  );

  return (
    <div className="dash">
      <aside className="dash-side">
        <div className="dash-brand">
          <img src="/brand/icon-64.png" alt="" width="36" height="36" />
          <strong>Orbyte</strong>
        </div>

        <nav className="dash-nav" aria-label="Dashboard">
          {navButton("overview", "Overview", <LayoutDashboard size={18} />)}
          {navButton("enquiries", "Enquiries", <Inbox size={18} />)}
          <button type="button" onClick={() => supabase.auth.signOut()}>
            <LogOut size={18} /> Logout
          </button>
        </nav>

        <small className="dash-user">{email}</small>
      </aside>

      <main className="dash-main">
        <header className="dash-header">
          <h1>{view === "overview" ? "Overview" : "Enquiries"}</h1>
          <button type="button" className="secondary-button" onClick={refresh} disabled={loading}>
            <RefreshCw size={16} /> {loading ? "Refreshing..." : "Refresh"}
          </button>
        </header>

        {loadError && <div className="form-status error" role="alert">{loadError}</div>}

        {loading && enquiries.length === 0 ? (
          <p className="dash-empty" role="status">Loading enquiries...</p>
        ) : loadError && enquiries.length === 0 ? null : view === "overview" ? (
          <>
            <div className="dash-stats">
              {stats.map(([label, value]) => (
                <div className="dash-stat" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div className="dash-subhead">
              <h2>Recent enquiries</h2>
              {enquiries.length > 0 && (
                <button type="button" className="secondary-button" onClick={() => setView("enquiries")}>
                  View all
                </button>
              )}
            </div>

            {enquiries.length === 0 ? (
              <p className="dash-empty">No enquiries yet.</p>
            ) : (
              <EnquiryList enquiries={enquiries.slice(0, 5)} onOpen={open} />
            )}
          </>
        ) : (
          <>
            <div className="dash-tools">
              <label className="dash-search">
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search name, email, phone, service or message"
                  aria-label="Search enquiries"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>

              <label className="dash-field">
                Status
                <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                  <option>All</option>
                  {STATUSES.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>
            </div>

            <p className="dash-count" role="status">
              Showing {results.length} of {enquiries.length}
            </p>

            {results.length === 0 ? (
              <p className="dash-empty">
                {enquiries.length === 0 ? "No enquiries yet." : "No enquiries match your search."}
              </p>
            ) : (
              <EnquiryList enquiries={results} onOpen={open} />
            )}
          </>
        )}
      </main>

      {selected && (
        <EnquiryDetails
          key={selected.id}
          enquiry={selected}
          saving={saving}
          error={saveError}
          onStatus={updateStatus}
          onClose={() => setOpenId(null)}
        />
      )}
    </div>
  );
}

// Decides what to show. The real protection is Row Level Security in Supabase.
function Dashboard() {
  const [session, setSession] = useState(undefined);
  const [access, setAccess] = useState({ userId: null, state: "" });
  const userId = session?.user?.id;

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => setSession(newSession));

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return undefined;
    let active = true;

    supabase.rpc("is_admin").then(({ data, error }) => {
      if (active) {
        setAccess({ userId, state: error ? "error" : data === true ? "admin" : "denied" });
      }
    });

    return () => {
      active = false;
    };
  }, [userId]);

  if (session === undefined || (userId && access.userId !== userId)) {
    return (
      <Screen>
        <p role="status">Checking your session...</p>
      </Screen>
    );
  }

  if (!session) return <Login />;

  if (access.state !== "admin") {
    return (
      <Screen>
        <div className="admin-login-card">
          <h1>{access.state === "denied" ? "Access denied" : "Could not verify access"}</h1>
          <p>
            {access.state === "denied"
              ? "This account is not authorized to use the dashboard."
              : "Check your connection and reload. If this is the first setup, run the database migration (supabase/admin_dashboard.sql)."}
          </p>
          <button type="button" className="secondary-button" onClick={() => supabase.auth.signOut()}>
            <LogOut size={16} /> Log out
          </button>
        </div>
      </Screen>
    );
  }

  return <Panel key={userId} email={session.user.email} />;
}

export default Dashboard;

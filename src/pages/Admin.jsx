import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import {
  LockKeyhole,
  LogOut,
  RefreshCw,
  Mail,
  Phone,
  CalendarDays,
} from "lucide-react";

const ADMIN_EMAIL = "architamdhole@gmail.com";

function Admin() {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session);
        setChecking(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMessage("Login failed. Check your email and password.");
      return;
    }

    if (data.user?.email !== ADMIN_EMAIL) {
      await supabase.auth.signOut();
      setErrorMessage("This account is not authorized to access the dashboard.");
    }
  };

  const fetchEnquiries = async () => {
    setFetching(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    setFetching(false);

    if (error) {
      setErrorMessage("Could not load enquiries. Check your admin access.");
      return;
    }

    setEnquiries(data || []);
  };

  useEffect(() => {
    if (session?.user?.email === ADMIN_EMAIL) {
      fetchEnquiries();
    }
  }, [session]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setEnquiries([]);
  };

  if (checking) {
    return (
      <div className="page admin-page">
        <section className="section">
          <p>Checking session...</p>
        </section>
      </div>
    );
  }

  if (!session || session.user.email !== ADMIN_EMAIL) {
    return (
      <div className="page admin-page">
        <section className="section admin-login-section">
          <form className="admin-login-card" onSubmit={handleLogin}>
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            {errorMessage && (
              <div className="form-status error">{errorMessage}</div>
            )}

            <button
              className="primary-button form-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Secure Login"}
            </button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="page admin-page">
      <section className="section admin-dashboard">
        <div className="admin-header">
          <div>
            <span className="eyebrow">PRIVATE DASHBOARD</span>
            <h1>Project Enquiries</h1>
            <p>Review and manage incoming website enquiries.</p>
          </div>

          <div className="admin-actions">
            <button
              className="secondary-button"
              onClick={fetchEnquiries}
              disabled={fetching}
            >
              <RefreshCw size={16} />
              {fetching ? "Refreshing..." : "Refresh"}
            </button>

            <button className="secondary-button" onClick={handleLogout}>
              <LogOut size={16} />
              Log Out
            </button>
          </div>
        </div>

        {errorMessage && (
          <div className="form-status error">{errorMessage}</div>
        )}

        <div className="admin-count">
          Total Enquiries: <strong>{enquiries.length}</strong>
        </div>

        {enquiries.length === 0 && !fetching ? (
          <div className="admin-empty">
            <h3>No enquiries yet</h3>
            <p>New website enquiries will appear here.</p>
          </div>
        ) : (
          <div className="admin-enquiry-grid">
            {enquiries.map((item) => (
              <article className="admin-enquiry-card" key={item.id}>
                <div className="admin-enquiry-top">
                  <span>{item.project_type}</span>
                  <small>
                    {new Date(item.created_at).toLocaleString("en-IN")}
                  </small>
                </div>

                <h3>{item.name}</h3>

                <div className="admin-contact-line">
                  <Mail size={15} />
                  <a href={`mailto:${item.email}`}>{item.email}</a>
                </div>

                <div className="admin-contact-line">
                  <Phone size={15} />
                  <a href={`tel:${item.phone}`}>{item.phone}</a>
                </div>

                <div className="admin-contact-line">
                  <CalendarDays size={15} />
                  <span>Budget: {item.budget || "Not specified"}</span>
                </div>

                <div className="admin-message">
                  <strong>Project Details</strong>
                  <p>{item.message}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Admin;
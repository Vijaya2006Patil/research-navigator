import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../authContext.jsx";
import PageHero from "../components/PageHero.jsx";

export default function AuthPage() {
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const isSignup = pathname === "/signup";
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setEmail("");
    setName("");
    setDesignation("");
    setPassword("");
    setConfirmPassword("");
    setError("");
  }, [isSignup]);

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (isSignup && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      if (isSignup) {
        await api.register({ name, designation, email, password });
      } else {
        await api.login({ email, password });
      }
      await refreshUser();
      navigate(state?.from?.pathname || "/", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section auth-page">
      <div className="container auth-layout">
        <PageHero image="home" eyebrow="A CLEARER WAY TO DO RESEARCH" title={isSignup ? "Make space for your next big idea." : "Welcome back to your research desk."} description="Save your plans, keep learning, and move your research forward." className="auth-visual" />
        <form className="form auth-form" onSubmit={submit}>
          <h1>{isSignup ? "Create your account" : "Log in"}</h1>
          <p className="muted">
            {isSignup
              ? "Create an account to keep your saved research plans connected to your login."
              : "Log in to access research plans saved to your account."}
          </p>
          {isSignup && (
            <>
              <label className="field">
                <span>Your name</span>
                <input type="text" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} maxLength={120} required />
              </label>
              <label className="field">
                <span>Designation</span>
                <input type="text" autoComplete="organization-title" value={designation} onChange={(event) => setDesignation(event.target.value)} maxLength={120} placeholder="e.g. Student, Research Scholar" required />
              </label>
            </>
          )}
          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              maxLength={254}
              required
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              maxLength={128}
              required
            />
            {isSignup && <small className="muted">Use 8 to 128 characters.</small>}
          </label>
          {isSignup && (
            <label className="field">
              <span>Confirm password</span>
              <input
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                minLength={8}
                maxLength={128}
                required
              />
            </label>
          )}
          {error && <p className="alert" role="alert">{error}</p>}
          <button className="btn btn-lg auth-submit" disabled={loading}>
            {loading ? "Please wait..." : isSignup ? "Create account" : "Log in"}
          </button>
          <p className="auth-switch">
            {isSignup ? "Already have an account? " : "New to Research Navigator? "}
            <Link to={isSignup ? "/login" : "/signup"} state={state}>
              {isSignup ? "Log in" : "Create an account"}
            </Link>
          </p>
          <p className="auth-note">Accounts and sessions are managed by this application's backend. There is no email verification or password recovery yet.</p>
        </form>
      </div>
    </section>
  );
}

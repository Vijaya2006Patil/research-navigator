import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../authContext.jsx";
import { api } from "../api.js";

const LINKS = [
  ["/", "Home"],
  ["/learn", "Learn"],
  ["/topic-finder", "Topic Finder"],
  ["/my-plan", "My Plan"],
  ["/library", "Library"],
  ["/saved-plans", "Saved Plans"],
];

export default function Navbar() {
  const { user, authError, signOut, refreshUser } = useAuth();
  const [logoutError, setLogoutError] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileDesignation, setProfileDesignation] = useState("");
  const [profileError, setProfileError] = useState("");
  const [profileSaving, setProfileSaving] = useState(false);

  async function saveProfile(event) {
    event.preventDefault();
    setProfileError("");
    setProfileSaving(true);
    try {
      await api.updateProfile({ name: profileName, designation: profileDesignation });
      await refreshUser();
      setProfileError("Profile saved.");
    } catch (error) {
      setProfileError(error.message);
    } finally {
      setProfileSaving(false);
    }
  }

  function toggleProfile() {
    if (!profileOpen) {
      setProfileName(user.name || "");
      setProfileDesignation(user.designation || "");
      setProfileError("");
    }
    setProfileOpen(!profileOpen);
  }

  async function logout() {
    setLogoutError("");
    setProfileOpen(false);
    try {
      await signOut();
    } catch (error) {
      setLogoutError(error.message);
    }
  }

  return (
    <header className="nav">
      <div className="container nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          Research Navigator
        </NavLink>
        <nav aria-label="Main">
          <ul className="nav-links">
            {LINKS.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-account">
          {user ? (
            <>
              <button className="nav-account-button" onClick={logout}>Log out</button>
              <button
                className="nav-profile"
                type="button"
                aria-label="Show account profile"
                aria-expanded={profileOpen}
                aria-controls="profile-email"
                onClick={toggleProfile}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
                </svg>
              </button>
              {profileOpen && (
                <div className="nav-profile-email" id="profile-email" role="status">
                  <span><small>Name</small><strong>{user.name || "Not provided"}</strong></span>
                  <span><small>Email</small><strong>{user.email}</strong></span>
                  <span><small>Designation</small><strong>{user.designation || "Not provided"}</strong></span>
                  {(!user.name || !user.designation) && (
                    <form className="nav-profile-complete" onSubmit={saveProfile}>
                      <label><span>Name</span><input value={profileName} onChange={(event) => setProfileName(event.target.value)} maxLength={120} required /></label>
                      <label><span>Designation</span><input value={profileDesignation} onChange={(event) => setProfileDesignation(event.target.value)} maxLength={120} required /></label>
                      <button className="btn" type="submit" disabled={profileSaving}>{profileSaving ? "Saving..." : "Save profile"}</button>
                      {profileError && <small className="nav-profile-message" role="status">{profileError}</small>}
                    </form>
                  )}
                  {user.name && user.designation && profileError && <small className="nav-profile-message" role="status">{profileError}</small>}
                </div>
              )}
            </>
          ) : (
            <>
              <Link className="nav-account-link" to="/login">Log in</Link>
              <Link className="nav-account-link nav-signup-link" to="/signup">Create account</Link>
            </>
          )}
        </div>
        {(authError || logoutError) && <span className="nav-auth-error" role="status">{logoutError || "Account status unavailable."}</span>}
      </div>
    </header>
  );
}

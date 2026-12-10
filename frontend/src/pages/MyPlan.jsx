import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { api, downloadBlob } from "../api.js";
import { useChatContext } from "../chatContext.jsx";
import PlanView from "../components/PlanView.jsx";
import PageHero from "../components/PageHero.jsx";

// Each domain provides a sample title and problem-statement hint.
const DOMAINS = {
  "Artificial Intelligence & Machine Learning": {
    title: "Detecting AI-generated images using transfer learning",
    problem: "What problem are you solving, and why do current approaches fall short?",
  },
  "Computer Science & Software Engineering": {
    title: "A web platform that guides students through research",
    problem: "What problem do users face, and what system will you build or study?",
  },
  "Data Science & Analytics": {
    title: "Predicting student dropout from academic records",
    problem: "What question will the data answer, and who will use the answer?",
  },
  "Cybersecurity": {
    title: "Improving security event detection using machine learning",
    problem: "What security problem are you trying to solve, and why do current approaches fall short?",
  },
  "IoT & Embedded Systems": {
    title: "Low-cost soil moisture monitoring for small farms",
    problem: "What do you want to measure or control, and what is difficult about it today?",
  },
  "Healthcare & Biomedical": {
    title: "Early detection of diabetic retinopathy from retinal images",
    problem: "What clinical or health problem are you addressing, and for whom?",
  },
  "Electronics & Communication": {
    title: "Energy-efficient routing in wireless sensor networks",
    problem: "Which performance problem in the system or network are you tackling?",
  },
  "Mechanical & Civil Engineering": {
    title: "Effect of fly ash on the strength of concrete",
    problem: "Which material, structure or process are you studying, and what do you want to improve?",
  },
  "Environmental Science": {
    title: "Urban air quality trends in Indian metro cities",
    problem: "Which environmental issue are you studying, and in which place or period?",
  },
  "Education & Social Sciences": {
    title: "Impact of online learning on student motivation",
    problem: "Which group of people are you studying, and what do you want to understand?",
  },
  "Business & Management": {
    title: "Factors affecting customer loyalty in online food delivery",
    problem: "Which business question are you studying, and what decision will it help?",
  },
  "Other": {
    title: "Your research title",
    problem: "What problem are you trying to solve or understand?",
  },
};

const GOALS = ["Mini project report", "Conference paper", "Journal paper", "Thesis or dissertation"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const WEEKS = [4, 8, 12, 16, 24, 36];

const EMPTY = { domain: "", customDomain: "", title: "", problem: "", level: "Beginner", goal: GOALS[0], weeks: 12 };

export default function MyPlan() {
  const location = useLocation();
  const { setContext } = useChatContext();
  const [form, setForm] = useState(EMPTY);
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState("");

  const cfg = DOMAINS[form.domain];
  const domainName = form.domain === "Other" ? form.customDomain.trim() : form.domain;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    const selectedTopic = location.state?.topic;
    if (!selectedTopic) return;
    const branch = location.state.branch || "";
    const knownDomain = Object.prototype.hasOwnProperty.call(DOMAINS, branch) && branch !== "Other";
    setForm((current) => ({
      ...current,
      title: selectedTopic,
      domain: knownDomain ? branch : "Other",
      customDomain: knownDomain ? "" : branch,
    }));
  }, [location.state]);

  // Tell the chatbot what the student is working on so answers match their plan
  useEffect(() => {
    const t = record ? record.plan.refined_title || record.title : form.title;
    setContext(domainName || t ? `Domain: ${domainName || "not chosen"}. Title: ${t || "not entered"}. Problem: ${form.problem || "not entered"}.` : "");
    return () => setContext("");
  }, [domainName, form.title, form.problem, record, setContext]);

  async function generate(e) {
    e.preventDefault();
    setError("");
    setSaved(false);
    if (!domainName) return setError("Choose a domain (or type your own if you chose Other).");
    if (form.title.trim().length < 5) return setError("Enter a title of at least 5 characters.");
    if (form.problem.trim().length < 20) return setError("Describe the problem in at least 20 characters.");
    setLoading(true);
    setRecord(null);
    try {
      const data = await api.generatePlan({
        domain: domainName,
        title: form.title.trim(),
        problem: form.problem.trim(),
        level: form.level,
        goal: form.goal,
        duration_weeks: Number(form.weeks),
      });
      setRecord(data);
      setTimeout(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth" }), 50);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function save() {
    setBusy("save");
    setError("");
    try {
      await api.savePlan(record);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy("");
    }
  }

  async function pdf() {
    setBusy("pdf");
    setError("");
    try {
      const blob = await api.planPdf(record);
      const name = (record.plan.refined_title || record.title).replace(/[^a-z0-9]+/gi, "-").slice(0, 50) || "research-plan";
      downloadBlob(blob, `${name}.pdf`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy("");
    }
  }

  return (
    <section className="section myplan-page">
      <div className="container">
        <PageHero image="plan" eyebrow="MAKE YOUR NEXT STEPS CLEAR" title="Build a plan that moves your idea forward." description="Tell us about your research and get a roadmap made for you." />
        <div className="plan-layout">
        <form className="form plan-form" onSubmit={generate} noValidate>

          <label className="field">
                <span>1. Domain</span>
            <select value={form.domain} onChange={(event) => setForm((current) => ({ ...current, domain: event.target.value }))} required>
              <option value="">Select your domain</option>
              {Object.keys(DOMAINS).map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>

          {form.domain === "Other" && (
            <label className="field">
              <span>Your domain</span>
              <input value={form.customDomain} onChange={set("customDomain")} maxLength={100} placeholder="e.g. Marine biology" />
            </label>
          )}

          {cfg && (
            <>
              <label className="field">
                <span>2. Research title or idea</span>
                <input value={form.title} onChange={set("title")} maxLength={300} placeholder={`e.g. ${cfg.title}`} />
              </label>
              <label className="field">
                <span>3. Problem statement</span>
                <textarea rows={4} value={form.problem} onChange={set("problem")} maxLength={2000} placeholder={cfg.problem} />
              </label>
              <div className="field-row">
                <label className="field">
                  <span>Your level</span>
                  <select value={form.level} onChange={set("level")}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select>
                </label>
                <label className="field">
                  <span>Final goal</span>
                  <select value={form.goal} onChange={set("goal")}>{GOALS.map((g) => <option key={g}>{g}</option>)}</select>
                </label>
                <label className="field">
                  <span>Time available</span>
                  <select value={form.weeks} onChange={set("weeks")}>{WEEKS.map((w) => <option key={w} value={w}>{w} weeks</option>)}</select>
                </label>
              </div>
              <button className="btn btn-lg" type="submit" disabled={loading}>
                {loading ? "Building your roadmap..." : "Generate my plan"}
              </button>
            </>
          )}
          {error && <p className="alert" role="alert">{error}</p>}
        </form>

        <div id="result">
          {loading && <div className="empty"><p>Building your roadmap. This takes about 15 to 30 seconds.</p></div>}
          {!loading && !record && <div className="empty"><p>Your roadmap will appear here. Generate a plan to save it or download it as a PDF.</p></div>}
          {record && (
            <>
              <div className="plan-actions" aria-label="Plan actions">
                <div>
                  <strong>Keep your plan</strong>
                  <p className="muted">Save it for later or download a PDF copy.</p>
                </div>
                <div className="row">
                  <button className="btn" onClick={pdf} disabled={Boolean(busy)}>{busy === "pdf" ? "Preparing PDF..." : "Download plan (PDF)"}</button>
                {saved ? (
                  <Link className="btn btn-ghost" to="/saved-plans">Saved. View saved plans</Link>
                ) : (
                  <button className="btn btn-ghost" onClick={save} disabled={Boolean(busy)}>{busy === "save" ? "Saving..." : "Save plan"}</button>
                )}
                </div>
              </div>
              <PlanView record={record} />
            </>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}

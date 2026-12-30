import { useEffect, useState } from "react";
import { api } from "../api.js";
import { useChatContext } from "../chatContext.jsx";
import PageHero from "../components/PageHero.jsx";

const SITES = [
  { name: "Google Scholar", mark: "G", url: "https://scholar.google.com", text: "Search papers, theses, books and citations across almost every subject." },
  { name: "OpenAlex", mark: "OA", url: "https://openalex.org", text: "A free, open catalogue of scholarly papers, authors and journals." },
  { name: "Semantic Scholar", mark: "S", url: "https://www.semanticscholar.org", text: "AI-assisted paper search with short summaries and citation links." },
  { name: "CORE", mark: "C", url: "https://core.ac.uk", text: "The world's largest collection of open access research papers." },
  { name: "PubMed", mark: "PM", url: "https://pubmed.ncbi.nlm.nih.gov", text: "Biomedical and life science papers from the US National Library of Medicine." },
  { name: "IEEE Xplore", mark: "IEEE", url: "https://ieeexplore.ieee.org", text: "Engineering, electronics and computer science papers and standards." },
  { name: "DOAJ", mark: "D", url: "https://doaj.org", text: "A directory of free, peer-reviewed open access journals." },
];

export default function Library() {
  const { setContext } = useChatContext();
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("general");
  const [fromYear, setFromYear] = useState("");
  const [toYear, setToYear] = useState("");
  const [results, setResults] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);
  const [comparing, setComparing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setContext("The student is browsing websites to find research papers.");
    return () => setContext("");
  }, [setContext]);

  async function search(e) {
    e.preventDefault();
    if (q.trim().length < 3) return setError("Type at least 3 characters.");
    if (fromYear && toYear && Number(fromYear) > Number(toYear)) return setError("The starting year must be before or equal to the ending year.");
    await loadPapers(q.trim(), sort, fromYear, toYear);
  }

  async function loadPapers(query, order, startYear = fromYear, endYear = toYear) {
    setLoading(true);
    setError("");
    setComparison(null);
    setSelectedIds([]);
    try {
      const { papers } = await api.searchPapers(query, order, startYear, endYear);
      setResults((papers || []).filter((paper) => Number(paper.year) <= 2026));
    } catch (err) {
      setError(err.message);
      setResults(null);
    } finally {
      setLoading(false);
    }
  }

  function changeSort(event) {
    const nextSort = event.target.value;
    setSort(nextSort);
    if (q.trim().length >= 3 && results !== null) loadPapers(q.trim(), nextSort, fromYear, toYear);
  }

  const orderedResults = results && [...results].sort((a, b) => {
    if (sort === "newest") return (Number(b.year) || 0) - (Number(a.year) || 0) || (Number(b.citations) || 0) - (Number(a.citations) || 0);
    if (sort === "oldest") return (Number(a.year) || 0) - (Number(b.year) || 0) || (Number(b.citations) || 0) - (Number(a.citations) || 0);
    if (sort === "general") return (Number(b.relevance_score) || 0) - (Number(a.relevance_score) || 0);
    return 0;
  });

  function togglePaper(id) {
    setSelectedIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 6) {
        setError("You can compare up to 6 papers at a time.");
        return current;
      }
      setError("");
      return [...current, id];
    });
    setComparison(null);
  }

  async function compareSelected() {
    const papers = (results || []).filter((paper) => selectedIds.includes(paper.id || paper.url || paper.title));
    setComparing(true);
    setError("");
    setComparison(null);
    try {
      const { comparison: result } = await api.comparePapers({ papers });
      setComparison(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setComparing(false);
    }
  }

  return (
    <section className="section library-page">
      <div className="container">
        <PageHero image="library" eyebrow="FIELD NOTES · RESEARCH LIBRARY" title="Research begins with a good source." description="Open trusted websites or search real papers to find the research that moves your question forward." />

        <section className="library-sources" aria-labelledby="sources-heading">
          <div className="library-section-heading">
            <div><span className="library-overline">CURATED PLACES TO LOOK</span><h2 id="sources-heading">Start with a trusted source</h2></div>
            <span className="source-count">{SITES.length} resources</span>
          </div>
          <div className="grid3 library-sites">
          {SITES.map((s) => (
            <a key={s.name} className="card card-link site" href={s.url} target="_blank" rel="noopener noreferrer">
              <span className="site-logo" aria-hidden="true">{s.mark}</span>
              <span className="site-topline"><span className="site-spark" aria-hidden="true">●</span><span>OPEN RESOURCE</span></span>
              <h3>{s.name}<span className="site-arrow" aria-hidden="true">↗</span></h3>
              <p>{s.text}</p>
              <span className="host">{new URL(s.url).hostname.replace("www.", "")}</span>
            </a>
          ))}
          </div>
        </section>

        <section className="block search-block library-search-panel" aria-labelledby="paper-search-heading">
          <div className="library-section-heading search-heading">
            <div><span className="library-overline">OPENALEX + CROSSREF · LIVE PAPER SEARCH</span><h2 id="paper-search-heading">Search papers and explore research gaps</h2></div>
            <span className="search-index" aria-hidden="true">02 <span>—</span> 03</span>
          </div>
          <p className="muted library-search-intro">Search real scholarly records. If OpenAlex is unavailable, the library tries Crossref, then you can compare selected abstracts.</p>
          <form className="search library-search" onSubmit={search}>
            <label className="library-search-input"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. transfer learning for image classification" aria-label="Search papers" /></label>
            <label className="library-year-label">From year
              <input type="number" min="1900" max="2026" value={fromYear} onChange={(e) => setFromYear(e.target.value)} placeholder="Any" aria-label="From year" />
            </label>
            <label className="library-year-label">To year
              <input type="number" min="1900" max="2026" value={toYear} onChange={(e) => setToYear(e.target.value)} placeholder="Any" aria-label="To year" />
            </label>
            <label className="library-sort-label">Sort by
              <select className="library-sort" value={sort} onChange={changeSort} aria-label="Sort papers by" disabled={loading}>
                <option value="general">In general</option>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
            </label>
            <button className="btn library-search-button" disabled={loading}>{loading ? <><span className="search-spinner" aria-hidden="true" />Searching...</> : <>Search papers <span aria-hidden="true">→</span></>}</button>
          </form>
          {error && <p className="alert" role="alert">{error}</p>}
          {results && results.length === 0 && <p>No papers found. Try different words.</p>}
          {results && results.length > 0 && (
            <>
              <div className="results-heading"><div><span className="library-overline">YOUR SEARCH RESULTS</span><h3>Research Gap Assistant</h3></div><span className="result-count">{results.length} papers found{results.length === 200 ? " · showing first 200" : ""}</span></div>
              <p className="muted">Select 2–6 papers to compare available abstracts, repeated limitations, and under-explored combinations.</p>
              <ul className="papers big">
                {orderedResults.map((p, i) => {
                  const id = p.id || p.url || p.title;
                  return (
                    <li key={id}>
                      <label className="paper-select">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(id)}
                          onChange={() => togglePaper(id)}
                          aria-label={`Select ${p.title} for comparison`}
                          disabled={!p.abstract || (!selectedIds.includes(id) && selectedIds.length >= 6)}
                        />
                        <span>
                          <a href={p.open_access_url || p.url} target="_blank" rel="noopener noreferrer">{p.title}</a>
                          <span className="muted paper-details">
                            {p.year} - {p.source || "OpenAlex"} {p.authors?.length ? `- ${p.authors.join(", ")}` : ""} - {p.citations} citations
                            {p.open_access_url ? " - free to read" : ""}
                            {p.abstract ? " - abstract available" : " - no abstract available; cannot compare"}
                          </span>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              <div className="row compare-controls">
                <button className="btn" onClick={compareSelected} disabled={comparing || selectedIds.length < 2}>
                  {comparing ? <><span className="search-spinner" aria-hidden="true" />Comparing papers...</> : <>Compare selected papers <span className="selection-count">{selectedIds.length}</span></>}
                </button>
                <span className="muted">Choose at least 2 and no more than 6.</span>
              </div>
            </>
          )}
          {comparing && <div className="empty compare-status" role="status"><p>Reviewing available abstracts for recurring limitations and possible gaps...</p></div>}
          {comparison && (
            <section className="comparison-results" aria-live="polite">
              <div className="gap-caution" role="note">
                <strong>AI can suggest possible research gaps, but it cannot establish novelty.</strong>
                <p>Suggestions are based only on the selected records and available abstracts. Before claiming novelty, you and your supervisor should read the original full papers and search the wider literature to verify the limitations and potential gap.</p>
              </div>
              <h3>Repeated limitations</h3>
              {comparison.repeated_limitations.length ? (
                <ul>{comparison.repeated_limitations.map((item, index) => (
                  <li key={index}><strong>{item.pattern}</strong><p>{item.evidence}</p><p className="muted">Evidence in: {item.evidence_papers.join("; ")}</p></li>
                ))}</ul>
              ) : <p>No repeated limitation was supported by the selected abstracts. Check the full papers for details.</p>}

              <h3>Under-explored combinations in this selection</h3>
              {comparison.underexplored_combinations.length ? (
                <ul>{comparison.underexplored_combinations.map((item, index) => (
                  <li key={index}><strong>{item.combination}</strong><p>{item.why_it_looks_less_represented}</p><p className="muted">Compared papers: {item.evidence_papers.join("; ")}</p></li>
                ))}</ul>
              ) : <p>No clear under-represented combination was identified in this small selection.</p>}

              <h3>Possible research gaps to verify</h3>
              {comparison.possible_gaps.length ? (
                <ul>{comparison.possible_gaps.map((item, index) => (
                  <li key={index}>
                    <strong>{item.gap}</strong><p>{item.rationale}</p>
                    {item.verify.length > 0 && <><span>Check before drawing a conclusion:</span><ul>{item.verify.map((question, questionIndex) => <li key={questionIndex}>{question}</li>)}</ul></>}
                  </li>
                ))}</ul>
              ) : <p>No specific gap hypothesis was supported by the selected records.</p>}
            </section>
          )}
        </section>
      </div>
    </section>
  );
}

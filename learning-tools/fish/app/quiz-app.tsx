"use client";

import { useEffect, useMemo, useState } from "react";
import type { Fish, FishPhoto } from "@/lib/fish";

type Mode = "1" | "2" | "3" | "4" | "flash";
type Field = "family" | "common" | "scientific";
type Answers = Partial<Record<Field, string>>;
type PhotoPool = "lecture" | "school" | "both";
type CommunityPhoto = { id: string; src: string; scientific_name: string };
type Question = { fish: Fish; photo: FishPhoto };

const fields: Field[] = ["family", "common", "scientific"];

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalized(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function randomLecturePhoto(item: Fish): FishPhoto {
  return item.photos[Math.floor(Math.random() * item.photos.length)];
}

export default function QuizApp({ seedFish }: { seedFish: Fish[] }) {
  const [screen, setScreen] = useState<"start" | "quiz" | "results" | "flash">("start");
  const [filter, setFilter] = useState("all");
  const [photoPool, setPhotoPool] = useState<PhotoPool>("lecture");
  const [community, setCommunity] = useState<CommunityPhoto[]>([]);
  const [poolLoaded, setPoolLoaded] = useState(false);
  const [setupStatus, setSetupStatus] = useState("");
  const [mode, setMode] = useState<Mode>("1");
  const [items, setItems] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [possible, setPossible] = useState(0);
  const [known, setKnown] = useState<number[]>([]);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    fetch("/api/pool")
      .then((response) => response.ok ? response.json() : { photos: [] })
      .then(({ photos }) => setCommunity(photos || []))
      .catch(() => setCommunity([]))
      .finally(() => setPoolLoaded(true));
    try { setKnown(JSON.parse(localStorage.getItem("tme17-known") || "[]")); } catch { /* ignore */ }
  }, []);

  const families = useMemo(() => [...new Set(seedFish.map((item) => item.family))].sort(), [seedFish]);
  const groups = useMemo(() => [...new Map(seedFish.map((item) => [item.group, item.groupTitle])).entries()].sort((a,b) => a[0]-b[0]), [seedFish]);
  const currentQuestion = items[index];
  const current = currentQuestion?.fish;
  const currentPhoto = currentQuestion?.photo;
  const activeFields = mode === "1" ? fields.slice(0, 1) : mode === "2" ? fields.slice(0, 2) : fields;

  const optionSets = useMemo(() => {
    if (!current) return { family: [], common: [], scientific: [] } as Record<Field, string[]>;
    return Object.fromEntries(fields.map((field) => {
      const alternatives = shuffle([...new Set(seedFish.map((item) => item[field]).filter((value) => value !== current[field]))]);
      return [field, shuffle([current[field], ...alternatives.slice(0, 3)])];
    })) as Record<Field, string[]>;
  }, [current, seedFish]);

  function filteredFish() {
    if (filter === "all") return seedFish;
    if (filter.startsWith("group:")) return seedFish.filter((item) => item.group === Number(filter.slice(6)));
    return seedFish.filter((item) => item.family === filter.slice(7));
  }

  function buildQuestions() {
    const fishPool = filteredFish();
    const lectureQuestions = fishPool.map((item) => ({ fish: item, photo: randomLecturePhoto(item) }));
    const allowed = new Map(fishPool.map((item) => [item.scientific, item]));
    const schoolQuestions = community.flatMap((entry) => {
      const item = allowed.get(entry.scientific_name);
      return item ? [{ fish: item, photo: { src: entry.src, source: "community" as const } }] : [];
    });
    if (photoPool === "lecture") return lectureQuestions;
    if (photoPool === "school") return schoolQuestions;
    return [...lectureQuestions, ...schoolQuestions];
  }

  function start(nextMode: Mode) {
    const chosen = shuffle(buildQuestions());
    if (!chosen.length) {
      setSetupStatus(poolLoaded ? "There are no approved Bigger School photographs in this practice set yet." : "The Bigger School is still loading. Please try again in a moment.");
      return;
    }
    setSetupStatus("");
    setItems(chosen); setMode(nextMode); setIndex(0); setScore(0); setPossible(0);
    setAnswers({}); setChecked(false); setFlipped(false);
    setScreen(nextMode === "flash" ? "flash" : "quiz");
  }

  function check() {
    if (!current) return;
    const gained = activeFields.reduce((sum, field) => {
      const accepted = field === "common" ? [current.common, ...current.aliases] : [current[field]];
      return sum + (accepted.some((value) => normalized(value) === normalized(answers[field] || "")) ? 1 : 0);
    }, 0);
    setScore((value) => value + gained); setPossible((value) => value + activeFields.length); setChecked(true);
  }

  function advance() {
    if (index + 1 >= items.length) return setScreen("results");
    setIndex((value) => value + 1); setAnswers({}); setChecked(false);
  }

  function moveFlash(delta: number) {
    setIndex((value) => (value + delta + items.length) % items.length); setFlipped(false);
  }

  function toggleKnown() {
    if (!current) return;
    const next = known.includes(current.id) ? known.filter((id) => id !== current.id) : [...known, current.id];
    setKnown(next); localStorage.setItem("tme17-known", JSON.stringify(next));
  }

  const poolDescriptions: Record<PhotoPool, string> = {
    lecture: "One question for every selected target, using only the original reference photographs.",
    school: "Only approved community photographs from The Bigger School.",
    both: "The full lecture set plus every approved Bigger School photograph as additional questions.",
  };

  if (screen === "start") return (
    <main className="page-shell hero-grid">
      <section className="hero-copy">
        <p className="eyebrow">Learn the silhouette first</p>
        <h1>Reef fish identification</h1>
        <p className="lede">Work through all ten body-shape groups, then use swim pattern, markings and special features to separate lookalikes.</p>
        <div className="id-order"><span><b>1</b> Shape</span><span><b>2</b> Swim pattern</span><span><b>3</b> Markings</span><span><b>4</b> Special features</span><span><b>5</b> Colour</span></div>
        <p className="note">Colour comes last—it can change with life stage, behaviour, depth and lighting.</p>
        <a className="school-banner" href="/school"><strong>The Bigger School of Fish</strong><span>Explore the separately approved community photograph collection →</span></a>
      </section>
      <section className="setup card">
        <label htmlFor="practice">Practice set</label>
        <select id="practice" value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="all">All fish targets</option>
          <optgroup label="Body-shape groups 1–10">{groups.map(([number, title]) => <option key={number} value={`group:${number}`}>{number} — {title}</option>)}</optgroup>
          <optgroup label="Families">{families.map((family) => <option key={family} value={`family:${family}`}>{family}</option>)}</optgroup>
        </select>
        <span className="field-label">Photo pool</span>
        <div className="segments pool-segments">
          <button className={photoPool === "lecture" ? "active" : ""} onClick={() => setPhotoPool("lecture")}>Reference images</button>
          <button className={photoPool === "school" ? "active" : ""} onClick={() => setPhotoPool("school")}>Bigger School</button>
          <button className={photoPool === "both" ? "active" : ""} onClick={() => setPhotoPool("both")}>Both</button>
        </div>
        <p className="pool-description">{poolDescriptions[photoPool]}</p>
        {photoPool !== "school" && <p className="reference-credit">Reference/training photographs belong to their respective photographers and copyright holders. Sophie Carolan does not claim authorship or ownership.</p>}
        {setupStatus && <div className="status error" role="status">{setupStatus}</div>}
        <div className="mode-grid">
          <button onClick={() => start("1")}><b>Level 1</b><span>Choose the family</span></button>
          <button onClick={() => start("2")}><b>Level 2</b><span>Family + randomised common name</span></button>
          <button onClick={() => start("3")}><b>Level 3</b><span>Family + randomised common + scientific names</span></button>
          <button onClick={() => start("4")}><b>Level 4</b><span>Type every answer</span></button>
          <button className="wide" onClick={() => start("flash")}><b>Flashcards</b><span>Flip cards by group or family</span></button>
        </div>
      </section>
    </main>
  );

  if (screen === "results") {
    const percent = possible ? Math.round(score / possible * 100) : 0;
    return <main className="page-shell"><section className="card result-card"><p className="eyebrow">Level {mode} complete</p><div className="score-ring" style={{"--score": `${percent * 3.6}deg`} as React.CSSProperties}><strong>{percent}%</strong></div><h1>{score} of {possible} points</h1><div className="button-row"><button className="primary" onClick={() => start(mode)}>Try again</button><button onClick={() => setScreen("start")}>Choose another level</button></div></section></main>;
  }

  if (screen === "flash" && current && currentPhoto) return (
    <main className="page-shell practice-shell">
      <div className="practice-top"><button className="text-button" onClick={() => setScreen("start")}>← Levels</button><span>{index + 1} / {items.length}</span><span>{known.length} known</span></div>
      <button className={`flashcard ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)}>
        <span className="flash-face front"><img src={currentPhoto.src} alt="Reef fish to identify" /><small>Tap to reveal</small></span>
        <span className="flash-face back"><span><small>Group {current.group} — {current.groupTitle}</small><i>{current.family}</i><strong>{current.common}</strong><em>{current.scientific}</em>{currentPhoto.phase && <span className="phase-badge">{currentPhoto.phase}</span>}<span><b>Look for:</b> {current.cue}</span><span className="photo-source">{currentPhoto.source === "community" ? "The Bigger School" : "Reference image"}</span></span></span>
      </button>
      <div className="flash-controls"><button onClick={() => moveFlash(-1)}>← Previous</button><button className="primary" onClick={() => setFlipped(!flipped)}>Flip</button><button onClick={toggleKnown}>{known.includes(current.id) ? "Known ✓" : "Mark known"}</button><button onClick={() => moveFlash(1)}>Next →</button></div>
    </main>
  );

  if (!current || !currentPhoto) return null;
  const canCheck = activeFields.every((field) => answers[field]?.trim());
  return (
    <main className="page-shell practice-shell">
      <div className="practice-top"><button className="text-button" onClick={() => setScreen("start")}>← Levels</button><span>Level {mode}</span><span>{index + 1} / {items.length}</span><span>{score} / {possible}</span></div>
      <div className="progress"><span style={{ width: `${index / items.length * 100}%` }} /></div>
      <section className="quiz-grid card">
        <div className="fish-photo"><img src={currentPhoto.src} alt="Reef fish to identify" /></div>
        <div className="question-panel"><small>Group {current.group} — {current.groupTitle}</small><h1>Identify this fish</h1>
          {activeFields.map((field) => <div className="answer-set" key={field}><label>{field === "scientific" ? "Scientific name" : field[0].toUpperCase() + field.slice(1)}</label>
            {mode === "4" ? <input className={field === "scientific" ? "latin" : ""} value={answers[field] || ""} disabled={checked} onChange={(event) => setAnswers({...answers, [field]: event.target.value})} /> :
              <div className="answer-options">{optionSets[field].map((value) => { const correct = checked && value === current[field]; const wrong = checked && answers[field] === value && value !== current[field]; return <button disabled={checked} className={`${answers[field] === value ? "selected" : ""} ${correct ? "correct" : ""} ${wrong ? "wrong" : ""} ${field === "scientific" ? "latin" : ""}`} onClick={() => setAnswers({...answers, [field]: value})} key={value}>{value}</button>; })}</div>}
          </div>)}
          {checked && <div className="feedback"><strong>{current.common}</strong><em>{current.scientific}</em><span>{current.family}</span>{currentPhoto.phase && <span className="phase-badge">{currentPhoto.phase}</span>}<p><b>Look for:</b> {current.cue}</p><span className="photo-source">{currentPhoto.source === "community" ? "The Bigger School" : "Reference image"}</span></div>}
          <button className="primary sticky-action" disabled={!canCheck} onClick={checked ? advance : check}>{checked ? index + 1 === items.length ? "See results" : "Next fish" : "Check answer"}</button>
        </div>
      </section>
    </main>
  );
}

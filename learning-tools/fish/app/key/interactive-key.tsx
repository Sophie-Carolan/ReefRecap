"use client";

import { useEffect, useMemo, useState } from "react";
import type { Fish } from "@/lib/fish";
import { groupKeys, groupTitles, masterKey, type KeyChoice } from "@/lib/dichotomous-key";

type Location = { section: "master" | "group"; group?: number; step: number };
type TrailItem = { location: Location; label: string };

export default function InteractiveKey({ catalogue }: { catalogue: Fish[] }) {
  const [uploadedPhoto, setUploadedPhoto] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [submitter, setSubmitter] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [location, setLocation] = useState<Location>({ section: "master", step: 1 });
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const [result, setResult] = useState<Fish | null>(null);

  const steps = location.section === "master" ? masterKey : groupKeys[location.group || 1];
  const current = steps.find((item) => item.id === location.step) || steps[0];
  const referencePhotos = useMemo(() => result?.photos || [], [result]);

  useEffect(() => () => {
    if (uploadedPhoto) URL.revokeObjectURL(uploadedPhoto);
  }, [uploadedPhoto]);

  function choose(choice: KeyChoice) {
    setTrail((items) => [...items, { location, label: choice.text }]);
    if (choice.target.startsWith("step:")) {
      setLocation({ ...location, step: Number(choice.target.slice(5)) });
      return;
    }
    if (choice.target.startsWith("group:")) {
      const nextGroup = Number(choice.target.slice(6));
      setLocation({ section: "group", group: nextGroup, step: 1 });
      return;
    }
    const scientific = choice.target.slice(5);
    setResult(catalogue.find((item) => item.scientific === scientific) || null);
  }

  function back() {
    if (!trail.length) return;
    const previous = trail[trail.length - 1];
    setTrail((items) => items.slice(0, -1));
    setLocation(previous.location);
    setResult(null);
  }

  function restart() {
    setLocation({ section: "master", step: 1 });
    setTrail([]);
    setResult(null);
  }

  function choosePhoto(file?: File) {
    if (!file) return;
    if (uploadedPhoto) URL.revokeObjectURL(uploadedPhoto);
    setUploadedPhoto(URL.createObjectURL(file));
    setUploadedFile(file);
    setFileName(file.name);
    setSubmitStatus(null);
    setLocation({ section: "master", step: 1 });
    setTrail([]);
    setResult(null);
  }

  function anotherPhoto() {
    if (uploadedPhoto) URL.revokeObjectURL(uploadedPhoto);
    setUploadedPhoto("");
    setUploadedFile(null);
    setFileName("");
    setSubmitter("");
    setSubmitStatus(null);
    restart();
  }

  async function submitToSchool() {
    if (!uploadedFile || !result || submitting) return;
    setSubmitting(true);
    setSubmitStatus(null);
    const extension = uploadedFile.type === "image/png" ? "png" : uploadedFile.type === "image/webp" ? "webp" : "jpg";
    const renamedFile = new File(
      [uploadedFile],
      `${result.scientific.replace(/\s+/g, "_")}.${extension}`,
      { type: uploadedFile.type, lastModified: uploadedFile.lastModified },
    );
    const form = new FormData();
    form.set("submitterName", submitter);
    form.set("scientificNames", JSON.stringify([renamedFile.name]));
    form.append("photos", renamedFile, renamedFile.name);
    try {
      const response = await fetch("/api/submit", { method: "POST", body: form });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The photo could not be sent.");
      setSubmitStatus({ kind: "ok", text: `Sent as ${renamedFile.name} for instructor review.` });
    } catch (error) {
      setSubmitStatus({ kind: "error", text: error instanceof Error ? error.message : "The photo could not be sent." });
    } finally {
      setSubmitting(false);
    }
  }

  const stage = result ? "Species" : location.section === "group" ? `Group ${location.group}` : "Body shape";

  return (
    <main className="page-shell key-page">
      <header className="key-intro">
        <div>
          <p className="eyebrow">Interactive dichotomous key</p>
          <h1>Follow the fish clues</h1>
          <p>Upload an unknown fish photograph, choose the statement that fits it best, and keep narrowing until the key suggests an identification.</p>
        </div>
        <div className="key-reminder"><b>Use this order</b><span>Shape → swim pattern → markings → special features → colour</span></div>
      </header>

      {!uploadedPhoto ? (
        <section className="key-upload card">
          <div className="key-upload-icon" aria-hidden="true">↥</div>
          <h2>Add your unknown fish photo</h2>
          <p>The photograph stays on this device while you use the key. A clear side view works best.</p>
          <label className="primary" htmlFor="key-photo">Choose a photo</label>
          <input id="key-photo" type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={(event) => choosePhoto(event.target.files?.[0])} />
          <small>JPG, PNG or WebP from a phone or computer</small>
        </section>
      ) : <>
      <div className="key-status" aria-label="Key progress">
        <span className="done">Body shape</span><i>›</i><span className={location.section === "group" || result ? "done" : ""}>{location.group ? `Group ${location.group}` : "Group"}</span><i>›</i><span className={result ? "done" : ""}>Species</span>
      </div>

      {result ? (
        <section className="key-result card" aria-live="polite">
          <div className="key-result-photo key-compare">
            <figure><img src={uploadedPhoto} alt="Your fish photo" /><figcaption>Your photo</figcaption></figure>
            {referencePhotos.map((reference, index) => <figure key={reference.src}><img src={reference.src} alt={`${result.common} lecture reference ${index + 1}`} /><figcaption>{reference.phase || "Lecture reference"}</figcaption></figure>)}
          </div>
          <div className="key-result-copy">
            <p className="eyebrow">Identification reached</p>
            <span className="result-group">Group {result.group} · {result.groupTitle}</span>
            <h2>{result.common}</h2>
            <em>{result.scientific}</em>
            <strong>{result.family}</strong>
            <p><b>Look for:</b> {result.cue}</p>
            <label className="key-submit-name" htmlFor="key-submitter">Contributor name <span>(optional)</span></label>
            <input id="key-submitter" className="key-submit-input" value={submitter} maxLength={80} onChange={(event) => setSubmitter(event.target.value)} />
            <div className="key-actions"><button onClick={back}>← One step back</button><button className="primary" disabled={submitting || submitStatus?.kind === "ok"} onClick={submitToSchool}>{submitStatus?.kind === "ok" ? "Sent for review ✓" : submitting ? "Sending…" : "Send to Bigger School review"}</button><button onClick={anotherPhoto}>Identify another photo</button></div>
            {submitStatus && <div className={`status ${submitStatus.kind === "error" ? "error" : ""}`} role="status">{submitStatus.text}</div>}
          </div>
        </section>
      ) : (
        <section className="key-workspace">
          <aside className="key-side card">
            <div className="key-mystery"><img src={uploadedPhoto} alt="Uploaded fish to identify" /><span>{fileName || "Unknown fish"}</span></div>
            <span className="key-stage">{stage}</span>
            <h2>{location.section === "master" ? "Start with silhouette" : groupTitles[location.group || 1]}</h2>
            <p>{location.section === "master" ? "Ignore colour at first. Use the illustrated body-form map, then compare the overall outline and unusual structural features." : "Now compare the two statements closely. Juvenile, initial-phase and terminal-phase fish may look very different."}</p>
            <b>{trail.length} choice{trail.length === 1 ? "" : "s"} made</b>
          </aside>

          <div className="key-question card">
            <div className="key-question-top"><span>{stage}</span><span>Couplet {current.id}</span></div>
            <h2>Which description best fits your fish?</h2>
            {location.section === "master" && current.id === 1 && <figure className="body-form-map"><img src="/body-form-map.png" alt="Ten illustrated reef-fish body-form groups, including discs and ovals, streamlined fish, tapered bodies, small ovals, heavy bodies, pectoral-fin swimmers, big-eyed fish, bottom dwellers, odd-shaped swimmers, eels and rays" /><figcaption>Compare your photograph with these ten body forms. Tap the image to enlarge it.</figcaption><a href="/body-form-map.png" target="_blank" rel="noreferrer" aria-label="Open body-form guide at full size" /></figure>}
            <div className="key-choices">
              {current.choices.map((choice, index) => (
                <button key={choice.text} onClick={() => choose(choice)}>
                  <span>{index === 0 ? "A" : "B"}</span><strong>{choice.text}</strong><i>Choose →</i>
                </button>
              ))}
            </div>
            <div className="key-footer"><button className="text-button" disabled={!trail.length} onClick={back}>← Back one choice</button><button className="text-button" onClick={restart}>Start over</button></div>
          </div>
        </section>
      )}

      {trail.length > 0 && <details className="key-trail"><summary>Your route through the key</summary><ol>{trail.map((item, index) => <li key={`${index}-${item.label}`}>{item.label}</li>)}</ol></details>}
      </>}
    </main>
  );
}

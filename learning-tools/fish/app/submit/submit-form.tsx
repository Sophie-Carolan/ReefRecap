"use client";

import { useMemo, useState } from "react";

type Target = { scientific: string; common: string; family: string; group: number; groupTitle: string };
type Entry = { file: File; name: string; preview: string };

function normalize(value: string) {
  return value.toLowerCase().replace(/\.[^.]+$/, "").replace(/[()]/g, " ").replace(/[_-]+/g, " ").replace(/\s+\d+\s*$/, "").replace(/\s+/g, " ").trim();
}

export default function SubmitForm({ targets }: { targets: Target[] }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [submitter, setSubmitter] = useState("");
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const byName = useMemo(() => new Map(targets.map((target) => [normalize(target.scientific), target])), [targets]);
  const matched = entries.map((entry) => byName.get(normalize(entry.name)));
  const ready = entries.length > 0 && matched.every(Boolean) && !busy;

  function choose(files: FileList | null) {
    if (!files) return;
    entries.forEach((entry) => URL.revokeObjectURL(entry.preview));
    setEntries([...files].slice(0, 20).map((file) => ({ file, name: file.name, preview: URL.createObjectURL(file) })));
    setStatus(null);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!ready) return;
    setBusy(true); setStatus(null);
    const form = new FormData();
    form.set("submitterName", submitter);
    form.set("scientificNames", JSON.stringify(entries.map((entry) => entry.name)));
    entries.forEach((entry) => form.append("photos", entry.file, entry.file.name));
    try {
      const response = await fetch("/api/submit", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Upload failed.");
      setStatus({ kind: "ok", text: `${result.count} photo${result.count === 1 ? "" : "s"} sent for instructor approval.` });
      entries.forEach((entry) => URL.revokeObjectURL(entry.preview));
      setEntries([]);
    } catch (error) {
      setStatus({ kind: "error", text: error instanceof Error ? error.message : "Upload failed." });
    } finally { setBusy(false); }
  }

  return <form className="form-card card" onSubmit={submit}>
    <div className="upload-drop">
      <label htmlFor="photos">Choose up to 20 fish photos</label>
      <input id="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => choose(event.target.files)} />
      <p className="help">JPEG, PNG or WebP, maximum 6 MB each. Example: <i>Acanthurus coeruleus.jpg</i> or <i>Acanthurus_coeruleus_2.jpg</i>.</p>
    </div>
    {entries.length > 0 && <div className="upload-list">{entries.map((entry, index) => {
      const match = matched[index];
      return <div className="upload-row" key={`${entry.file.name}-${index}`}>
        <img src={entry.preview} alt="Upload preview" />
        <div><input aria-label={`Scientific name for ${entry.file.name}`} list="scientific-targets" value={entry.name} onChange={(event) => setEntries(entries.map((item, itemIndex) => itemIndex === index ? {...item, name: event.target.value} : item))} />
          {match ? <div className="match"><i>{match.scientific}</i> → {match.common} · {match.family} · Group {match.group}</div> : <div className="no-match">No exact target match yet—edit the scientific name.</div>}
        </div>
      </div>;
    })}</div>}
    <datalist id="scientific-targets">{targets.map((target) => <option value={target.scientific} key={target.scientific}>{target.common}</option>)}</datalist>
    <label htmlFor="submitter">Student or pair name <span className="help">(optional)</span></label>
    <input id="submitter" value={submitter} maxLength={80} onChange={(event) => setSubmitter(event.target.value)} />
    <button className="primary" type="submit" disabled={!ready}>{busy ? "Uploading…" : "Send for approval"}</button>
    {status && <div className={`status ${status.kind === "error" ? "error" : ""}`} role="status">{status.text}</div>}
  </form>;
}

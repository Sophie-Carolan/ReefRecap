"use client";

import { useEffect, useState } from "react";

type Photo = { id: string; src: string; scientific_name: string; common_name: string; family: string; group_number: number; group_title: string; submitter_name?: string };

export default function SchoolGallery() {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [showManager, setShowManager] = useState(false);
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [status, setStatus] = useState("");
  useEffect(() => { fetch("/api/pool").then((response) => response.json()).then((data) => setPhotos(data.photos || [])).catch(() => setPhotos([])); }, []);

  async function unlock() {
    setStatus("");
    const response = await fetch("/api/school/manage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const payload = await response.json();
    if (!response.ok) return setStatus(payload.error || "Sign in with your owner account to manage photos.");
    setUnlocked(true);
    setStatus("Management mode is active. Delete carefully: removed photographs cannot be restored here.");
  }

  async function removePhoto(photo: Photo) {
    if (!window.confirm(`Delete ${photo.common_name} from The Bigger School? This cannot be undone.`)) return;
    setStatus("Deleting photograph…");
    const response = await fetch(`/api/school/photo/${photo.id}`, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const payload = await response.json();
    if (!response.ok) return setStatus(payload.error || "The photograph could not be deleted.");
    setPhotos((current) => current?.filter((item) => item.id !== photo.id) || []);
    setStatus("Photograph deleted from The Bigger School.");
  }

  if (!photos) return <div className="card empty-state">Loading the school…</div>;
  return <>
    <section className="school-manager card">
      <button className="secondary" onClick={() => { setShowManager((value) => !value); setStatus(""); }}>Manage photos</button>
      {showManager && !unlocked && <div className="school-manager-login"><a href="/signin-with-chatgpt?return_to=%2Fschool" target="_blank" rel="noopener noreferrer">Owner sign-in</a><button className="primary" onClick={unlock}>Check owner access</button></div>}
      {unlocked && <button className="secondary" onClick={() => { setUnlocked(false); setPassword(""); setShowManager(false); setStatus(""); }}>Exit management mode</button>}
      {status && <p className={status.includes("Incorrect") || status.includes("could not") ? "manager-error" : ""} role="status">{status}</p>}
    </section>
    {!photos.length ? <div className="card empty-state"><h2>The school is ready to grow</h2><p>Approved class photographs will appear here.</p><a href="/submit">Contribute the first set →</a></div> :
      <div className="gallery-grid">{photos.map((photo) => <figure className="fish-tile" key={photo.id}><img src={photo.src} alt={photo.common_name} loading="lazy" /><figcaption><strong>{photo.common_name}</strong><em>{photo.scientific_name}</em><span>{photo.family} · Group {photo.group_number}</span>{photo.submitter_name && <span>Submitted by {photo.submitter_name}</span>}{unlocked && <button className="delete-photo" onClick={() => removePhoto(photo)}>Delete photo</button>}</figcaption></figure>)}</div>}
  </>;
}

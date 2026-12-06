"use client";

import { useCallback, useEffect, useState } from "react";

type Submission = { id: string; original_filename: string; scientific_name: string; common_name: string; family: string; group_number: number; group_title: string; submitter_name?: string; submitted_at: string; status: "pending" | "approved" | "rejected"; approve_count: number; reject_count: number; my_vote?: "approve" | "reject" | null };

export default function AdminReview() {
  const [items, setItems] = useState<Submission[] | null>(null);
  const [error, setError] = useState("");
  const reviewerId = useCallback(() => {
    const key = "tme17-anonymous-reviewer";
    let value = localStorage.getItem(key);
    if (!value) {
      value = crypto.randomUUID();
      localStorage.setItem(key, value);
    }
    return value;
  }, []);
  const load = useCallback(() => fetch("/api/admin/submissions", { cache: "no-store", headers: { "x-tme17-reviewer-id": reviewerId() } }).then(async (response) => { const data = await response.json(); if (!response.ok) throw new Error(data.error); setItems(data.submissions || []); }).catch((reason) => setError(reason.message || "Could not load submissions.")), [reviewerId]);
  useEffect(() => { load(); }, [load]);

  async function act(id: string, action: "approve" | "reject") {
    const response = await fetch(`/api/admin/submissions/${id}`, { method: "POST", headers: { "Content-Type": "application/json", "x-tme17-reviewer-id": reviewerId() }, body: JSON.stringify({ action }) });
    if (!response.ok) { const data = await response.json(); return setError(data.error || "Action failed."); }
    load();
  }

  if (error) return <div className="status error">{error}</div>;
  if (!items) return <div className="card empty-state">Loading submissions…</div>;
  if (!items.length) return <div className="card empty-state"><h2>No photographs awaiting review</h2><p>New community uploads will appear here.</p></div>;
  return <div className="review-grid">{items.map((item) => <figure className="fish-tile" key={item.id}><img src={`/api/admin/photo/${item.id}`} alt={item.common_name} loading="lazy" /><figcaption><span className="badge">{item.status}</span><strong>{item.common_name}</strong><em>{item.scientific_name}</em><span>{item.family} · Group {item.group_number}</span><span>{item.original_filename}{item.submitter_name ? ` · ${item.submitter_name}` : ""}</span><div className="peer-counts"><span>✓ {item.approve_count}/2 approve</span><span>✕ {item.reject_count}/2 reject</span></div>{item.status === "pending" ? <div className="review-actions"><button className={`approve ${item.my_vote === "approve" ? "selected" : ""}`} onClick={() => act(item.id, "approve")}>{item.my_vote === "approve" ? "Your vote: approve" : "Vote approve"}</button><button className={`reject ${item.my_vote === "reject" ? "selected" : ""}`} onClick={() => act(item.id, "reject")}>{item.my_vote === "reject" ? "Your vote: reject" : "Flag incorrect"}</button></div> : <p className="review-complete">Peer review complete</p>}</figcaption></figure>)}</div>;
}

import AdminReview from "./review";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  return <main className="page-shell"><header className="content-head"><p className="eyebrow">Community peer review</p><h1>Review the next shoal</h1><p>No sign-in is needed. Each photograph needs two matching reviews before it joins The Bigger School or is rejected. This browser remembers its vote for each photograph.</p></header><AdminReview /></main>;
}

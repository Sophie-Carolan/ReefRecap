import { fish } from "@/lib/fish";
import SubmitForm from "./submit-form";

export default function SubmitPage() {
  return (
    <main className="page-shell">
      <header className="content-head">
        <p className="eyebrow">Contribute photographs</p>
        <h1>Add to the Bigger School</h1>
        <p>Name each photo with its scientific name, select the files, and the app will match the common name, family and body-shape group. Nothing joins the quiz until the instructor approves it.</p>
      </header>
      <SubmitForm targets={fish.map(({ scientific, common, family, group, groupTitle }) => ({ scientific, common, family, group, groupTitle }))} />
    </main>
  );
}

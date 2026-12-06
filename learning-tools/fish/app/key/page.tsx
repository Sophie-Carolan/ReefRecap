import { fish } from "@/lib/fish";
import InteractiveKey from "./interactive-key";

export default function KeyPage() {
  return <InteractiveKey catalogue={fish} />;
}

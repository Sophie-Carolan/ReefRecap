import { fish } from "@/lib/fish";
import QuizApp from "./quiz-app";

export default function Home() {
  return <QuizApp seedFish={fish} />;
}

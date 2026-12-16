import type { Metadata } from "next";
import { ChurchSurveyForm } from "@/components/survey/church-survey-form";
import styles from "./survey.module.css";
export const metadata: Metadata = {
  title: "Growing Together | 2026 Church Family Survey",
  description: "Your voice matters. Help David's Temple prepare to grow together in 2027. An anonymous, 3–5 minute church family survey.",
  alternates: { canonical: "/survey" },
};
export default function SurveyPage() {
  return <main className={styles.survey}>
    <div className={styles.container}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>David&apos;s Temple Missionary Baptist Church</p>
        <h1>Growing Together.</h1>
        <p className={styles.subtitle}>2026 Church Family Survey</p>
        <p className={styles.tagline}>Reflecting on where we are.<br className={styles.mobileBreak} /> Preparing for where God is leading us.</p>
        <p className={styles.welcome}>Your voice matters. As we prepare for a new year, we want to better understand how we can help you grow in your faith and experience life together as a church family.</p>
        <ul className={styles.badges}><li>3–5 minutes</li><li>Anonymous survey</li></ul>
      </header>
      <ChurchSurveyForm />
    </div>
  </main>;
}

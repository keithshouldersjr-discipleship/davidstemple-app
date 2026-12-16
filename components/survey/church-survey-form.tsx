"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { growthPriorities, surveyQuestions } from "@/lib/church-survey";
import styles from "@/app/survey/survey.module.css";

const storageKey = "dt-church-survey-2026-v2";
export function ChurchSurveyForm() {
  const [ready, setReady] = useState(false);
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const id = useRef("");
  const inFlight = useRef(false);
  const confirmation = useRef<HTMLElement>(null);

  useEffect(() => {
    let completed = false;
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
      completed = saved?.complete === true;
      if (!completed) {
        id.current = saved?.id || crypto.randomUUID();
        sessionStorage.setItem(storageKey, JSON.stringify({ id: id.current }));
      }
    } catch { id.current = crypto.randomUUID(); }
    queueMicrotask(() => {
      if (completed) setSuccess(true);
      setReady(true);
    });
  }, []);
  useEffect(() => { if (success) confirmation.current?.focus(); }, [success]);
  useEffect(() => {
    if (!ready || success) return;
    const controller = new AbortController();
    fetch("/api/survey/token", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ submissionId: id.current }), signal: controller.signal })
      .then(async response => { const result = await response.json(); if (!response.ok) throw new Error(result.message || "Please try again later."); setToken(result.token); })
      .catch(e => { if (e.name !== "AbortError") setError("The survey couldn't connect. Please refresh this page to try again."); });
    return () => controller.abort();
  }, [ready, success]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true; setPending(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/survey", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId: id.current, token, website: form.get("website"), ratings: surveyQuestions.map((_, i) => Number(form.get(`rating-${i}`))), priorities: form.getAll("priorities"), highlight: form.get("highlight"), feedback: form.get("feedback") }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true || result.submissionId !== id.current) throw new Error(result.message || "We couldn't confirm your response was saved. Please try again.");
      try { sessionStorage.setItem(storageKey, JSON.stringify({ id: id.current, complete: true })); } catch { /* Confirmation still works when browser storage is unavailable. */ }
      setSuccess(true);
    } catch (e) { setError(e instanceof Error ? e.message : "We couldn't connect. Please try again. Your answers are still here."); }
    finally { setPending(false); inFlight.current = false; }
  }

  if (success) return <section ref={confirmation} tabIndex={-1} className={`${styles.card} ${styles.confirmation}`} aria-labelledby="survey-thanks">
    <span aria-hidden="true" className={styles.checkmark}>✓</span>
    <h2 id="survey-thanks">Thank you for sharing!</h2>
    <p>Your voice matters as we prepare to grow together in 2027.</p>
  </section>;

  return <form onSubmit={submit} className={styles.form} aria-busy={pending}>
    <fieldset disabled={pending || !ready} className={styles.card}>
      <legend className={styles.srOnly}>Your Spiritual Journey</legend>
      <p className={styles.sectionLabel}>Section 1</p>
      <h2>Your Spiritual Journey</h2>
      <p className={styles.instructions}>Select the number that best describes your experience. All four ratings are required.</p>
      {surveyQuestions.map((item, i) => <fieldset key={item.question} className={styles.question}>
        <legend>{i + 1}. {item.question} <span className={styles.srOnly}>(required)</span></legend>
        <div className={styles.ratings}>{[1, 2, 3, 4, 5].map(n => <label key={n}>
          <input type="radio" name={`rating-${i}`} value={n} required aria-label={`${n}${n === 1 ? ` — ${item.low}` : n === 5 ? ` — ${item.high}` : ""}`} />
          <span>{n}</span>
        </label>)}</div>
        <div className={styles.scale} aria-hidden="true"><span>{item.low}</span><span>{item.high}</span></div>
      </fieldset>)}
    </fieldset>
    <fieldset disabled={pending || !ready} className={styles.card}>
      <legend className={styles.srOnly}>Looking Ahead to 2027</legend>
      <p className={styles.sectionLabel}>Section 2</p>
      <h2>Looking Ahead to 2027</h2>
      <fieldset className={styles.priorities}>
        <legend>5. In what areas would you like our church to help you grow?</legend>
        <p className={styles.instructions}>Select all that apply.</p>
        <div className={styles.options}>{growthPriorities.map(option => <label key={option}><input type="checkbox" name="priorities" value={option} /><span>{option}</span></label>)}</div>
      </fieldset>
      <div className={styles.feedback}>
        <label htmlFor="survey-highlight">6. What is one highlight from this year—or one thing you are looking forward to next year?</label>
        <p id="highlight-help" className={styles.instructions}>This could be a worship service, ministry event, fellowship, outreach effort, or other church experience that stood out to you.</p>
        <textarea id="survey-highlight" name="highlight" rows={5} maxLength={2000} aria-describedby="highlight-help highlight-privacy" placeholder="Share a favorite moment or something you are excited about (optional)…" />
        <p id="highlight-privacy" className={styles.instructions}>Optional · Up to 2,000 characters. Please leave out names and contact details to keep your response anonymous.</p>
      </div>
      <div className={styles.feedback}>
        <label htmlFor="survey-feedback">7. What would you like your pastor to know as we prepare for 2027?</label>
        <p id="feedback-help" className={styles.instructions}>You may share a concern, suggestion, personal need, or something you would love to see our church do in the coming year.</p>
        <textarea id="survey-feedback" name="feedback" rows={7} maxLength={5000} aria-describedby="feedback-help feedback-privacy" placeholder="Share your thoughts here (optional)…" />
        <p id="feedback-privacy" className={styles.instructions}>Optional · Up to 5,000 characters. Please leave out names and contact details to keep your response anonymous.</p>
      </div>
    </fieldset>
    <div className={styles.honeypot} aria-hidden="true"><label>Leave this blank<input type="text" name="website" autoComplete="off" tabIndex={-1} /></label></div>
    <div className={styles.closing}><p>Thank you for being a part of our church family. Together, we want to become more like Christ and help others do the same.</p><p className={styles.signature}>— Pastor Keith Shoulders II</p></div>
    {error && <p role="alert" className={styles.error}>{error}</p>}
    <Button type="submit" size="lg" disabled={pending || !ready || !token} className={styles.submit}>{pending ? "Saving your response…" : "Submit my response"}</Button>
    <p className={styles.privacy}>No name, email address, or account required.</p>
    <noscript><p>Please enable JavaScript in your browser to submit this survey.</p></noscript>
  </form>;
}

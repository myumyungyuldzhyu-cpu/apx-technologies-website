"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import styles from "./CinematicExperience.module.css";

const scenes = [
  { image: "/redesign/hero-background.png", bg: "Бъдещето не се чака.", en: "The future is not something we wait for.", subBg: "То се създава.", subEn: "It is something we create." },
  { image: "/redesign/why-apx-background.png", bg: "От идея към реалност.", en: "From vision to reality.", subBg: "Технологии. Дизайн. Иновации.", subEn: "Technology. Design. Innovation." },
  { image: "/redesign/cinematic-innovation.png", bg: "Създаваме възможности.", en: "We create opportunities.", subBg: "Уебсайтове, платформи и дигитални продукти.", subEn: "Websites, platforms and digital products." },
  { image: "/redesign/contact-background.png", bg: "Създадени в България.", en: "Built in Bulgaria.", subBg: "С глобално мислене.", subEn: "Thinking global." },
  { image: "/redesign/hero-background.png", bg: "APX TECHNOLOGIES", en: "APX TECHNOLOGIES", subBg: "WE CREATE THE DIGITAL FUTURE.", subEn: "WE CREATE THE DIGITAL FUTURE." },
];
const boundaries = [0, 9000, 18000, 27000, 35000, 50000];
export default function CinematicExperience({ onClose }: { onClose: () => void }) {
  const { language } = useLanguage();
  const en = language === "en";
  const dialog = useRef<HTMLDialogElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = boundaries[boundaries.length - 1];
  const finished = elapsed >= total;
  const index = Math.max(0, boundaries.slice(0, -1).filter(start => elapsed >= start).length - 1);
  const scene = scenes[index];
  useEffect(() => {
    const node = dialog.current;
    const previous = document.body.style.overflow;
    node?.showModal();
    document.body.style.overflow = "hidden";
    return () => { node?.close(); document.body.style.overflow = previous; };
  }, []);
  useEffect(() => {
    if (paused || finished) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      setElapsed(value => Math.min(total, value + delta));
    }, 50);
    return () => window.clearInterval(timer);
  }, [paused, finished, total]);
  useEffect(() => {
    const node = audio.current;
    if (!node) return;
    if (paused || finished || muted) { node.pause(); return; }
    node.currentTime = Math.min(elapsed / 1000, 49.99);
    void node.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
    return () => node.pause();
    // Sync at playback state transitions, not on every animation tick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, finished, muted, en]);
  return (
    <dialog ref={dialog} className={styles.dialog} aria-label="APX Cinematic Experience" onCancel={event => { event.preventDefault(); onClose(); }}>
      <audio ref={audio} src={`/redesign/audio/cinematic-${en ? "en" : "bg"}.mp3`} preload="auto" />
      <div className={styles.stage}>
        <div key={index} className={styles.image} style={{ backgroundImage: `url('${scene.image}')`, animationDuration: `${(boundaries[index + 1] - boundaries[index]) / 1000}s`, animationPlayState: paused || finished ? "paused" : "running" }} />
        <div className={styles.shade} />
        <div className={styles.orbit} aria-hidden="true" />
        <header className={styles.header}><span>APX / THE NEXT DIMENSION</span><button autoFocus type="button" onClick={onClose} aria-label={en ? "Close presentation" : "Затвори презентацията"}>✕</button></header>
        <div key={`text-${index}`} className={styles.copy} aria-live="polite"><small>0{index + 1} / 05</small><h2>{en ? scene.en : scene.bg}</h2><p>{en ? scene.subEn : scene.subBg}</p>{finished && <button type="button" onClick={onClose}>{en ? "Explore APX" : "Открий APX"} →</button>}</div>
        <footer className={styles.footer}>
          <div className={styles.progress} role="progressbar" aria-label={en ? "Presentation progress" : "Прогрес на презентацията"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(elapsed / total * 100)}><span style={{ width: `${elapsed / total * 100}%` }} /></div>
          <div className={styles.controls}><button type="button" onClick={() => { if (finished) { setElapsed(0); setPaused(false); } else setPaused(v => !v); }}>{finished ? (en ? "Replay" : "Отначало") : paused ? (en ? "Play" : "Продължи") : (en ? "Pause" : "Пауза")}</button><button type="button" onClick={() => {
            if (blocked && audio.current) {
              audio.current.currentTime = elapsed / 1000;
              void audio.current.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
            } else setMuted(v => !v);
          }} aria-pressed={!muted}>{blocked ? (en ? "Enable sound" : "Включи звук") : muted ? (en ? "Sound on" : "Включи звук") : (en ? "Mute" : "Без звук")}</button><span>{Math.floor(elapsed / 1000)} / 50 s</span><button type="button" onClick={onClose}>{en ? "Skip" : "Пропусни"} →</button></div>
        </footer>
      </div>
    </dialog>
  );
}

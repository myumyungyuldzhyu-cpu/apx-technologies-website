"use client";

import AnimatedFlag from "./AnimatedFlag";

import { useState } from "react";
import CinematicExperience from "./CinematicExperience";
import { useLanguage } from "./LanguageProvider";
import styles from "./WelcomeHero.module.css";

const ACCEPTING_PROJECTS: boolean = true;

export default function WelcomeHero() {
  const [open, setOpen] = useState(false);
  const [cinematic, setCinematic] = useState(false);
  const { language, setLanguage } = useLanguage();
  const en = language === "en";
  const links = [[en ? "Home" : "Начало", "#home"], [en ? "About" : "За нас", "#about"], [en ? "Portfolio" : "Портфолио", "#projects"], [en ? "Partnerships" : "Партньорства", "#partnerships"], [en ? "Contact" : "Контакти", "#contact"]];
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.art} aria-hidden="true">
        <AnimatedFlag />
      </div>
      <header className={styles.header}>
        <a href="#home" className={styles.brand} aria-label="APX Technologies">AP<span>X</span><small>TECHNOLOGIES</small></a>
        <button type="button" className={styles.menu} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={en ? "Menu" : "Меню"}>☰</button>
        <nav className={`${styles.nav} ${open ? styles.open : ""}`} aria-label={en ? "Main navigation" : "Основна навигация"}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div style={{display:"flex", alignItems:"center", gap:8, flexShrink:0}}>
          <div role="group" aria-label={en ? "Language" : "Език"} style={{display:"flex", border:"1px solid #397bb4", borderRadius:20, padding:3, background:"#061225"}}>
            {(["bg", "en"] as const).map(value => <button key={value} type="button" aria-pressed={language === value} onClick={() => setLanguage(value)} style={{border:0, borderRadius:16, padding:"6px 9px", fontSize:12, fontWeight:700, color:"white", background:language === value ? "#086bd9" : "transparent"}}>{value.toUpperCase()}</button>)}
          </div>
          <a className={styles.headerContact} href="tel:+359899277511">{en ? "Contact us" : "Свържи се с нас"}</a>
        </div>
      </header>
      <div className={styles.content}>
        <p className={styles.kicker}>APX TECHNOLOGIES</p>
        <div className={`${styles.availability} ${!ACCEPTING_PROJECTS ? styles.unavailable : ""}`}>
          <span className={styles.availabilityDot} aria-hidden="true" />
          {ACCEPTING_PROJECTS ? (en ? "AVAILABLE FOR NEW PROJECTS" : "ПРИЕМАМЕ НОВИ ПРОЕКТИ") : (en ? "CURRENTLY FULLY BOOKED" : "В МОМЕНТА СМЕ ЗАЕТИ")}
        </div>
        <h1>WE CREATE<br/>THE DIGITAL<br/><strong>FUTURE.</strong></h1>
        <p className={styles.motto}>{en ? "I don't wait for opportunities." : "Не чакам възможностите."}<br/>{en ? "I create them." : "Създавам ги."}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#projects">{en ? "Discover APX" : "Открий APX"} <span>→</span></a>
          <button type="button" className={styles.secondary} style={{ background: "transparent", border: 0, cursor: "pointer" }} onClick={() => setCinematic(true)}><span aria-hidden="true">▶</span> {en ? "Watch presentation" : "Гледай презентация"}</button>
        </div>
      <button type="button" className={styles.cinemaCard} onClick={() => setCinematic(true)} aria-label={en ? "Watch The Next Dimension, 50 seconds" : "Гледай The Next Dimension, 50 секунди"}>
        <span className={styles.cinemaPreview} aria-hidden="true"><span className={styles.cinemaPlay}>▶</span><span className={styles.cinemaDuration}>00:50</span></span>
        <span className={styles.cinemaInfo}>
          <span className={styles.cinemaEyebrow}>CINEMATIC EXPERIENCE</span>
          <strong>THE NEXT DIMENSION</strong>
          <span className={styles.cinemaMeta}><span>{en ? "Watch presentation" : "Гледай презентацията"} →</span><span>BG / EN</span></span>
        </span>
      </button>
      </div>
      <div className={styles.global}>BULGARIA<br/><span>→</span><br/>GLOBAL</div>
      <a className={styles.scroll} href="#projects">{en ? "Scroll" : "Надолу"} <i/></a>
      {cinematic && <CinematicExperience onClose={() => setCinematic(false)} />}
    </section>
  );
}

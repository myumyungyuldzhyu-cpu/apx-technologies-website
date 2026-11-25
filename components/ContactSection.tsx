"use client";

import { Phone, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.scene} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>LET’S BUILD TOGETHER</p>
          <h2 id="contact-title">{en ? "Are you ready to bring your " : "Готови ли сте да реализирате своята "}<span>{en ? "digital vision to life?" : "дигитална визия?"}</span></h2>
          <p className={styles.description}>{en ? "Every great idea starts with a conversation. Let’s create the future together." : "Всяка голяма идея започва с разговор. Нека създадем бъдещето заедно."}</p>
          <a className={styles.cta} href="tel:+359899277511">{en ? "Discuss your project" : "Обсъдете своя проект"} <ArrowUpRight size={19} aria-hidden="true" /></a>
        </div>
        <div className={styles.contact}>
          <a className={styles.phone} href="tel:+359899277511" aria-label={en ? "Call +359 899 277 511" : "Обадете се на +359 899 277 511"}>
            <span className={styles.phoneIcon}><Phone size={24} strokeWidth={1.6} aria-hidden="true" /></span>
            <span className={styles.label}>{en ? "GET IN TOUCH" : "СВЪРЖЕТЕ СЕ С НАС"}</span>
            <strong>+359 899 277 511</strong>
            <span className={styles.call}>{en ? "Call us" : "Обадете се"} <ArrowUpRight size={15} aria-hidden="true" /></span>
          </a>
          <div className={styles.brand} aria-label="APX Technologies">
            <div className={styles.logo}>AP<span>X</span></div>
            <div className={styles.brandName}>TECHNOLOGIES</div>
            <p>BUILT IN BULGARIA. THINKING GLOBAL.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
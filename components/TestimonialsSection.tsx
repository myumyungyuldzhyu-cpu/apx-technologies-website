"use client";

import { useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import styles from "./TestimonialsSection.module.css";

type Review = { client: string; textBg: string; textEn?: string; logo?: string; rating?: number; url?: string; projectBg?: string; projectEn?: string };
// Добавяй само действителни отзиви с разрешение за публикуване.
const reviews: Review[] = [{
  client: "Неземен Рай",
  rating: 10,
  url: "https://www.nezemenray.shop",
  projectBg: "Онлайн магазин за персонализирани подаръци",
  projectEn: "Online store for personalised gifts",
  textBg: `Искрено съм много доволна от крайния резултат! Сайтът е прекрасен, стилен и напълно отговаря на представите ми за „Неземен рай“. Най-много ми харесва цялостната визия, нежният дизайн и начинът, по който са представени продуктите ми.

Успя да реализираш идеите и желанията ми, като вложи внимание към всеки детайл. Комуникацията ни беше чудесна, отношението ти – изключително професионално, а работата с теб беше истинско удоволствие.

Сайтът е удобен, лесен за използване и създава точното усещане за моя бранд. Оценявам цялостната ти работа с 10 от 10!

С удоволствие бих ти се доверила отново за бъдещи проекти и бих препоръчала услугите ти на всеки, който търси качествена работа, професионализъм и отношение от сърце.

Благодаря ти, че превърна идеите ми в нещо толкова красиво и реално! 🤗`,
  textEn: `I am genuinely very happy with the final result! The website is beautiful, stylish and fully matches my vision for Nezemen Ray. What I love most is the overall look, the delicate design and the way my products are presented.

You brought my ideas and wishes to life, paying attention to every detail. Our communication was wonderful, your approach was extremely professional, and working with you was a real pleasure.

The website is convenient, easy to use and creates exactly the right feeling for my brand. I rate your overall work 10 out of 10!

I would happily trust you again with future projects and recommend your services to anyone looking for quality work, professionalism and heartfelt care.

Thank you for turning my ideas into something so beautiful and real! 🤗`,
}];

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const en = language === "en";
  const rail = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  if (!reviews.length) return null;
  function move(direction: number) {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: direction * ((card?.offsetWidth ?? 320) + 20), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <section id="testimonials" className={styles.section} aria-labelledby="testimonials-title">
      <header className={styles.heading}>
        <p>APX TECHNOLOGIES / CLIENT TESTIMONIALS</p>
        <h2 id="testimonials-title">{en ? "Trust built on" : "Доверие, изградено"} <span>{en ? "results." : "с резултати."}</span></h2>
        <p>{en ? "Feedback from our clients." : "Мненията на нашите клиенти."}</p>
      </header>
      {reviews.length > 1 && <div className={styles.controls}>
        <span>{reviews.length} {en ? "REVIEWS" : "ОТЗИВИ"}</span>
        <div><button type="button" onClick={() => move(-1)} aria-label={en ? "Previous review" : "Предишен отзив"}>←</button><button type="button" onClick={() => move(1)} aria-label={en ? "Next review" : "Следващ отзив"}>→</button></div>
      </div>}
      <div className={`${styles.rail} ${reviews.length === 1 ? styles.single : ""}`} ref={rail} tabIndex={reviews.length > 1 ? 0 : undefined} aria-label={en ? "Client reviews" : "Клиентски отзиви"}>
        {reviews.map((review, index) => (
          <article className={styles.card} key={`${review.client}-${index}`}>
            <span className={styles.quote} aria-hidden="true">“</span>
            {review.rating != null && <span className={styles.rating}>{review.rating}/10</span>}
            <blockquote lang={en && review.textEn ? "en" : "bg"} id={`review-${index}`}>
              {(en && review.textEn ? review.textEn : review.textBg).split("\n\n").slice(0, expanded[index] ? undefined : 1).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </blockquote>
            <button type="button" className={styles.readMore} aria-expanded={!!expanded[index]} aria-controls={`review-${index}`} onClick={() => setExpanded(prev => ({ ...prev, [index]: !prev[index] }))}>
              {expanded[index] ? (en ? "Show less" : "Покажи по-малко") : (en ? "Read full review" : "Прочети целия отзив")} {expanded[index] ? "↑" : "↓"}
            </button>
            <div className={styles.client}>
              {review.logo && <img src={review.logo} alt="" loading="lazy" />}
              <div><strong>{review.client}</strong><small>{en ? (review.projectEn ?? "APX Technologies client") : (review.projectBg ?? "Клиент на APX Technologies")}</small></div>
            </div>
            {review.url && <a className={styles.visit} href={review.url} target="_blank" rel="noopener noreferrer">{en ? "Visit website" : "Посети уебсайта"} ↗</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
"use client";

import { ArrowUpRight, Lightbulb, ShieldCheck, Globe, Handshake, ChevronDown } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import styles from "./WhyChooseAPX.module.css";

const values = [
  { title: ["Иновации", "Innovation"], description: ["Съвременни технологии и индивидуални решения.", "Modern technologies and tailored solutions."], icon: Lightbulb },
  { title: ["Качество", "Quality"], description: ["Внимание към дизайна, детайлите и функционалността.", "Attention to design, detail and functionality."], icon: ShieldCheck },
  { title: ["Глобално мислене", "Global mindset"], description: ["Дигитални решения с перспектива за развитие.", "Digital solutions designed with future growth in mind."], icon: Globe },
  { title: ["Партньорство", "Partnership"], description: ["Прозрачна комуникация и индивидуален подход.", "Transparent communication and a personalised approach."], icon: Handshake },
];

const benefits = [
  { bg: ["Безплатна консултация", "Обсъждаме вашата идея, целите и възможните решения без предварителен ангажимент."], en: ["Free consultation", "We discuss your idea, goals and possible solutions with no upfront commitment."] },
  { bg: ["30 дни безплатна поддръжка", "След предаването на проекта получавате 30 дни техническа поддръжка за проблеми с договорените функционалности."], en: ["30 days of free support", "After project delivery, you receive 30 days of technical support for issues with the agreed functionality."] },
  { bg: ["Без задължителни месечни такси", "Не изискваме абонамент за поддръжка. Допълнителните услуги се договарят отделно. Домейнът, хостингът и външните услуги могат да имат собствени такси."], en: ["No mandatory monthly fees", "We do not require a maintenance subscription. Additional services are agreed separately. Domains, hosting and third-party services may have their own fees."] },
  { bg: ["Обучение за управление", "При проект с административен панел предоставяме безплатно първоначално обучение за работа със системата."], en: ["Administration training", "For projects with an administration panel, we provide free initial training on how to use the system."] },
  { bg: ["Плащане на два етапа", "50% при започване на проекта и 50% след завършване и одобрение, преди окончателното предаване."], en: ["Two-stage payment", "50% at the start of the project and 50% after completion and approval, before final delivery."] },
  { bg: ["Развитие без ограничения", "Проектираме решения с възможност за бъдещо разширяване чрез нови функционалности, страници и интеграции."], en: ["Room to grow", "We design solutions that can be expanded with new features, pages and integrations."] },
];

export default function WhyChooseAPX() {
  const { language } = useLanguage();
  const en = language === "en";
  const index = en ? 1 : 0;
  return (
    <section className={styles.section} id="why-apx" aria-labelledby="apx-benefits-title">
      <div className={styles.scene}>
        <div className={styles.art} aria-hidden="true" />
        <div className={styles.intro}>
          <p className={styles.kicker}>WHY APX <span /></p>
          <h2 id="apx-benefits-title">{en ? "Why choose " : "Защо да изберете "}<span>APX Technologies?</span></h2>
          <p className={styles.description}>{en ? "More than a website. You receive a personalised approach, transparent terms and a digital solution designed with your business in mind." : "Повече от уебсайт. Получавате индивидуален подход, прозрачни условия и дигитално решение, създадено с мисъл за вашия бизнес."}</p>
          <a className={styles.cta} href="#contact">{en ? "Discuss your project" : "Обсъдете своя проект"} <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <div className={styles.values}>
          {values.map(({ title, description, icon: Icon }) => (
            <article className={styles.value} key={title[0]}>
              <div className={styles.icon}><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></div>
              <div><h3>{title[index]}</h3><p>{description[index]}</p></div>
            </article>
          ))}
        </div>
      </div>
      <details className={styles.details}>
        <summary>{en ? "Learn more about our terms" : "Научи повече за нашите условия"} <ChevronDown size={18} aria-hidden="true" /></summary>
        <div className={styles.benefits}>
          {benefits.map((benefit, i) => <article key={benefit.bg[0]}><span>{String(i + 1).padStart(2, "0")}</span><h3>{benefit[language][0]}</h3><p>{benefit[language][1]}</p></article>)}
        </div>
      </details>
    </section>
  );
}
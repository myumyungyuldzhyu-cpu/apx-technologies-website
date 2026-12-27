"use client";

import { useState, useRef } from "react";
import { useLanguage } from "./LanguageProvider";
import styles from "./ProjectsGallery.module.css";

type Project = {
  name: string;
  description: string;
  descriptionEn: string;
  status: string;
  category: string;
  image: string;
  url: string | null;
  caseStudy?: string;
  caseStudyEn?: string;
  bonusPackage?: boolean;
};

// Снимките трябва да са в public/projects/
const projects: Project[] = [
  {
    name: "Малки усмивки",
    description: "Професионален уебсайт за организиране на детски празници и събития.",
    descriptionEn: "Professional website for children's parties and events.",
    status: "Завършен проект",
    category: "WEBSITE",
    image: "/projects/malki-usmivki.webp",
    url: "https://www.malkiusmivki.com",
    caseStudy: "/case-studies/malki-usmivki-bg.pdf",
    bonusPackage: true,
  },
  {
    name: "Неземен Рай",
    description: "Завършен онлайн магазин за персонализирани подаръци и специални поводи.",
    descriptionEn: "Completed online store for personalised gifts and special occasions.",
    status: "Завършен проект",
    category: "E-COMMERCE",
    image: "/projects/nezemen-rai.webp",
    url: "https://www.nezemenray.shop",
  },
  
  {
    name: "APX Residence",
    description: "Демонстрационен уебсайт за жилищна сграда с интерактивен избор на етажи и апартаменти, архитектурни планове и интериорни визуализации.",
    descriptionEn: "Residential property demo website with interactive floor and apartment selection, architectural plans and interior visualisations.",
    status: "Демо",
    category: "WEBSITE",
    image: "/projects/residence-hero.png",
    url: null, // След активиране: "https://residence.apxtechnologies.dev"
  },
  {
    name: "Rio Grande Restaurant",
    description:
      "Премиум демонстрационен уебсайт за ресторант с кинематографично влизане, анимирани врати, интерактивно меню с цени и адаптивен дизайн.",
    descriptionEn:
      "Premium restaurant demo website with a cinematic entrance, animated doors, an interactive menu with prices and responsive design.",
    status: "Завършен проект",
    category: "WEBSITE",
    image: "/projects/rio-grande.webp",
    url: "https://rio-grande.apxtechnologies.dev",
  },

  {
    name: "FIN-TEX",
    description: "Корпоративен сайт за иновативни строителни системи",
    descriptionEn: "Corporate website for innovative construction systems",
    status: "Завършен проект",
    category: "WEBSITE",
    image: "/projects/fin-tex.webp",
    url: "https://fin-tex.vercel.app/",
  },
  {
    name: "Делчеви – Мебели",
    description: "Концепция за сайт за мебелни решения",
    descriptionEn: "Website concept for furniture solutions",
    status: "Завършен проект",
    category: "WEBSITE",
    image: "/projects/delchevi-mebeli.webp",
    url: "https://www.delchevi-mebeli.com",
  },
  {
    name: "Dentalux Premium",
    description: "Премиум демо сайт за дентална клиника",
    descriptionEn: "Premium demo website for a dental clinic",
    status: "Завършен проект",
    category: "WEBSITE",
    image: "/projects/dentalux-premium.webp",
    url: "https://dentalux.apxtechnologies.dev",
  },
  {
    name: "Перголи",
    description: "Концепция за сайт за перголи",
    descriptionEn: "Website concept for pergolas",
    status: "Завършен проект",
    category: "WEBSITE",
    image: "/projects/pergoli.webp",
    url: "https://pergola.apxtechnologies.dev",
  },
  {
    name: "APX Care",
    description:
      "Платформа за грижа и сигурност на възрастни хора и връзка с близките",
    descriptionEn: "Care and safety platform for older adults, connecting them with loved ones",
    status: "Завършен проект",
    category: "PLATFORM",
    image: "/projects/apx-care.webp",
    url: "https://care.apxtechnologies.dev",
  },
  {
    name: "Около Мен",
    description: "Регионален бизнес каталог",
    descriptionEn: "Regional business directory",
    status: "Завършен проект",
    category: "DIRECTORY",
    image: "/projects/okolo-men.webp",
    url: "https://www.okolomen.com",
  },
  {
    name: "APX Shoes",
    description: "Онлайн магазин за обувки",
    descriptionEn: "Online shoe store",
    status: "Завършен проект",
    category: "E-COMMERCE",
    image: "/projects/apx-shoes.webp",
    url: "https://shoes.apxtechnologies.dev",
  },
  
  {
    name: "APX Clothing",
    description: "Концепция за собствен моден бранд",
    descriptionEn: "Concept for an independent fashion brand",
    status: "Завършен проект",
    category: "BRAND",
    image: "/projects/apx-clothing.webp",
    url: "https://clothing.apxtechnologies.dev",
  },
  {
    name: "APX Parfume",
    description: "Парфюмерия с продукти под бранда APX",
    descriptionEn: "Perfume store featuring APX-branded products",
    status: "Завършен проект",
    category: "BRAND",
    image: "/projects/apx-parfume.webp",
    url: "https://parfume.apxtechnologies.dev",
  },
  {
    name: "APX Chat",
    description: "Приложение за комуникация и съобщения",
    descriptionEn: "Communication and messaging application",
    status: "В разработка",
    category: "PLATFORM",
    image: "/projects/apx-chat.webp",
    url: null,
  },
  {
    name: "APX Market Analysis",
    description: "Платформа за технически и пазарен анализ",
    descriptionEn: "Technical and market analysis platform",
    status: "В разработка",
    category: "TRADING",
    image: "/projects/apx-market-analysis.webp",
    url: null,
  },
  {
    name: "APX Vision Studio",
    description: "Концепция за AI визуализации на интериори",
    descriptionEn: "AI-powered interior visualization concept",
    status: "В разработка",
    category: "AI",
    image: "/projects/apx-vision-studio.webp",
    url: null,
  },
  {
    name: "APX Mobile",
    description: "Сайт за мобилни телефони и представяне на модели",
    descriptionEn: "Website showcasing mobile phones and models",
    status: "Завършен проект",
    category: "E-COMMERCE",
    image: "/projects/apx-mobile.webp",
    url: "https://mobile.apxtechnologies.dev",
  },
  {
    name: "APX Detailing",
    description: "Сайт за автомобилен детайлинг, услуги и галерия",
    descriptionEn: "Automotive detailing website, services and gallery",
    status: "Завършен проект",
    category: "WEBSITE",
    image: "/projects/apx-detailing.webp",
    url: "https://detailing.apxtechnologies.dev",
  },
  {
    name: "APX Start",
    description:
      "Платформа за цели, обучение и практически материали",
    descriptionEn: "Platform for goals, learning and practical resources",
    status: "В разработка",
    category: "PLATFORM",
    image: "/projects/apx-start.webp",
    url: null,
  },
  {
    name: "APX Wear",
    description: "Моден онлайн магазин",
    descriptionEn: "Online fashion store",
    status: "В разработка",
    category: "E-COMMERCE",
    image: "/projects/apx-wear.webp",
    url: null,
  },
];

const filters = [
  "ВСИЧКИ",
  "WEBSITE",
  "E-COMMERCE",
  "PLATFORM",
  "TRADING",
  "BRAND",
  "AI",
  "DIRECTORY",
];

const categoryBg: Record<string, string> = {
  "ВСИЧКИ": "ВСИЧКИ", WEBSITE: "УЕБСАЙТ", "E-COMMERCE": "ОНЛАЙН МАГАЗИН",
  PLATFORM: "ПЛАТФОРМА", TRADING: "ТРЕЙДИНГ", BRAND: "БРАНД", AI: "AI", DIRECTORY: "КАТАЛОГ",
};
const statusEn: Record<string, string> = {
  "В разработка": "In development", "Проект": "Project", "Демо": "Demo", "Завършен проект": "Completed project",
};
function ProjectImage({ project, en }: { project: Project; en: boolean }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={styles.placeholder}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 8,
          textAlign: "center",
          padding: 20,
        }}
      >
        <span>{en ? project.category : categoryBg[project.category]}</span>
        <strong>{project.name}</strong>
        <small>{en ? "Check file:" : "Проверете файла:"} {project.image}</small>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${en ? "Preview of" : "Изглед от"} ${project.name}`}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "contain",
        objectPosition: "center",
        backgroundColor: "#0b1428",
      }}
    />
  );
}

function ProjectRow({ items, en, completed }: { items: Project[]; en: boolean; completed: boolean }) {
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const title = completed ? (en ? "Completed projects" : "Завършени проекти") : (en ? "Projects in development" : "Проекти в разработка");
  function move(direction: number) {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: direction * ((card?.offsetWidth ?? 300) + 20), behavior: "smooth" });
  }
  return (
    <div className={styles.projectRow}>
      <div className={styles.controls}>
        <div><h3 className={styles.rowTitle}>{title}</h3><span>{items.length} {en ? (items.length === 1 ? "PROJECT" : "PROJECTS") : (items.length === 1 ? "ПРОЕКТ" : "ПРОЕКТА")}</span></div>
        <div className={styles.arrows}>
          <button type="button" disabled={!items.length} aria-label={`${title}: ${en ? "Previous" : "Назад"}`} onClick={() => move(-1)}>←</button>
          <button type="button" disabled={!items.length} aria-label={`${title}: ${en ? "Next" : "Напред"}`} onClick={() => move(1)}>→</button>
        </div>
      </div>
      {items.length ? <>
      <div className={styles.grid} ref={rail} tabIndex={0} aria-label={title} onScroll={(e) => {
        const el = e.currentTarget;
        setPosition(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
      }}>
        {items.map((project) => (
          <article
            className={`${styles.card} ${project.bonusPackage ? styles.signatureCard : ""}`}
            key={project.name}
          >
            <div className={styles.visual}>
              {project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer"
                  aria-label={`${en ? "Visit" : "Посети"} ${project.name}`}
                  style={{ display: "block", width: "100%", height: "100%" }}>
                  <ProjectImage project={project} en={en} />
                </a>
              ) : (
                <ProjectImage project={project} en={en} />
              )}

              <span className={`${styles.status} ${project.status !== "В разработка" ? styles.completed : ""}`}>
                {en ? (statusEn[project.status] ?? project.status) : project.status}
              </span>
            </div>

            <div className={styles.info}>
              <div className={project.bonusPackage ? styles.signatureLayout : styles.standardLayout}>
                <div className={styles.projectDetails}>
              <span className={styles.index}>
                {String(projects.indexOf(project) + 1).padStart(2, "0")}
                {" / "}
                {en ? project.category : categoryBg[project.category]}
              </span>

              <h3>{project.name}</h3>

              <p>{en ? project.descriptionEn : project.description}</p>

              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${en ? "Visit the website of" : "Посети сайта на"} ${project.name}`}
                >
                  {en ? "Visit website" : "Посети сайта"} ↗
                </a>
              ) : (
                <span className={styles.noLink}>
                  {en ? "Project showcase" : "Представяне на проекта"}
                </span>
              )}
            
              </div>

                
              </div>

              <div className={styles.projectExtras}>
                {(project.caseStudy || project.caseStudyEn) && (
                <a
                  className={styles.caseStudy}
                  href={
                    en
                      ? project.caseStudyEn || project.caseStudy
                      : project.caseStudy || project.caseStudyEn
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6M8 13h8M8 17h8" />
                  </svg>

                  <span className={styles.caseStudyText}>
                    <strong>
                      {en ? "Project case study" : "За проекта"} — PDF
                    </strong>
                    <small>
                      Signature Edition 2027
                      {en && !project.caseStudyEn ? " · BG" : ""}
                    </small>
                  </span>

                  <span aria-hidden="true">↗</span>
                </a>
              )}

                {project.bonusPackage && (
                  <div className={styles.bonusPackage}>
                    <div className={styles.bonusHeader}>
                      <svg
                        className={styles.giftIcon}
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="8" width="18" height="4" rx="1"/>
                        <path d="M5 12v9h14v-9M12 8v13"/>
                        <path d="M12 8H7.5a2.5 2.5 0 1 1 2.3-3.5L12 8Z"/>
                        <path d="M12 8h4.5a2.5 2.5 0 1 0-2.3-3.5L12 8Z"/>
                      </svg>

                      <span className={styles.bonusTitle}>
                        {en ? "BONUS PACKAGE" : "БОНУС ПАКЕТ"}
                      </span>
                    </div>

                    <div className={styles.bonusItems}>
                      <div className={styles.bonusItem}>
                        <span className={styles.bonusCheck} aria-hidden="true">✓</span>
                        <div>
                          <strong>
                            {en ? "30 days of free" : "30 дни безплатна"}
                          </strong>
                          <small>
                            {en ? "website support" : "поддръжка на сайта"}
                          </small>
                        </div>
                      </div>

                      <div className={styles.bonusItem}>
                        <span className={styles.bonusCheck} aria-hidden="true">✓</span>
                        <div>
                          <strong>
                            {en ? "Business guide" : "Бизнес наръчник"}
                          </strong>
                          <small>
                            {en ? "Risk management, communication, marketing" : "Риск мениджмънт, комуникация, маркетинг"}
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.progress} aria-hidden="true"><span style={{ width: `${Math.max(8, position * 100)}%` }} /></div>
      </> : <p className={styles.empty}>{en ? "No projects in this category." : "Няма проекти в тази категория."}</p>}
    </div>
  );
}

export default function ProjectsGallery() {
  const { language } = useLanguage();
  const en = language === "en";
  const [filter, setFilter] = useState("ВСИЧКИ");
  const shown = filter === "ВСИЧКИ" ? projects : projects.filter(p => p.category === filter);
  return (
    <section className={styles.section} id="projects">
      
      <aside
        className={styles.globalBonus}
        aria-label={en ? "Client bonus package" : "Бонус пакет за всеки клиент"}
      >
        <div className={styles.globalBonusHeader}>
          <svg
            className={styles.globalGift}
            width="42"
            height="42"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="8" width="18" height="4" rx="1"/>
            <path d="M5 12v9h14v-9M12 8v13"/>
            <path d="M12 8H7.5a2.5 2.5 0 1 1 2.3-3.5L12 8Z"/>
            <path d="M12 8h4.5a2.5 2.5 0 1 0-2.3-3.5L12 8Z"/>
          </svg>

          <span className={styles.globalBonusTitle}>
            {en ? "BONUS PACKAGE" : "БОНУС ПАКЕТ"}
          </span>
        </div>

        <div className={styles.globalBonusSubtitle}>
          {en ? "FOR EVERY CLIENT" : "ЗА ВСЕКИ КЛИЕНТ"}
        </div>

        <div className={styles.globalBonusItems}>
          <div className={styles.globalBonusItem}>
            <span className={styles.globalBonusCheck} aria-hidden="true">✓</span>
            <div>
              <strong>
                {en ? "30 days of free" : "30 дни безплатна"}
              </strong>
              <small>
                {en ? "Technical website support" : "Техническа поддръжка на сайта"}
              </small>
            </div>
          </div>

          <div className={styles.globalBonusItem}>
            <span className={styles.globalBonusCheck} aria-hidden="true">✓</span>
            <div>
              <strong>
                {en ? "Business guide" : "Бизнес наръчник"}
              </strong>
              <small>
                {en ? "Risk management" : "Риск мениджмънт"}
              </small>
              <small>
                {en ? "Communication" : "Комуникация"}
              </small>
              <small>
                {en ? "Marketing" : "Маркетинг"}
              </small>
            </div>
          </div>
        </div>

        <div className={styles.globalBonusFooter}>
          {en
            ? "INCLUDED AT NO EXTRA COST"
            : "БЕЗ ДОПЪЛНИТЕЛНО ЗАПЛАЩАНЕ"}
        </div>
      </aside>

<div className={styles.heading}>
        <p className={styles.eyebrow}>
          APX TECHNOLOGIES / PORTFOLIO
        </p>

        <h2>
          {en ? "Our" : "Нашите"} <span>{en ? "projects." : "проекти."}</span>
        </h2>

        <p>
          {en ? "Websites, online stores and our own digital products — from idea to working concept." : "Сайтове, онлайн магазини и собствени дигитални продукти — от идея до работеща концепция."}
        </p>
      </div>

      <div
        className={styles.filters}
        aria-label={en ? "Filter by category" : "Филтър по категория"}
      >
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? styles.active : ""}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
          >
            {en ? (f === "ВСИЧКИ" ? "ALL" : f) : categoryBg[f]}
          </button>
        ))}
      </div>

      <ProjectRow key={`completed-${filter}`} items={shown.filter(p => p.status !== "В разработка")} en={en} completed />
      <ProjectRow key={`development-${filter}`} items={shown.filter(p => p.status === "В разработка")} en={en} completed={false} />
      <footer className={styles.footer}>
        © 2026 APX Technologies · {en ? "From idea to real solution." : "От идея към реално решение."}
      </footer>
    </section>
  );
}

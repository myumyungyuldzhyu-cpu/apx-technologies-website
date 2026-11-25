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
};

// Снимките трябва да са в public/projects/
const projects: Project[] = [
  {
    name: "APX Shoes",
    description: "Онлайн магазин за обувки",
    descriptionEn: "Online shoe store",
    status: "В разработка",
    category: "E-COMMERCE",
    image: "/projects/apx-shoes.webp",
    url: null,
  },
  {
    name: "FIN-TEX",
    description: "Корпоративен сайт за иновативни строителни системи",
    descriptionEn: "Corporate website for innovative construction systems",
    status: "Проект",
    category: "WEBSITE",
    image: "/projects/fin-tex.webp",
    url: "https://fin-tex.vercel.app/",
  },
  {
    name: "Перголи",
    description: "Концепция за сайт за перголи",
    descriptionEn: "Website concept for pergolas",
    status: "Демо",
    category: "WEBSITE",
    image: "/projects/pergoli.webp",
    url: "https://pergola-demo-alpha.vercel.app/",
  },
  {
    name: "APX Clothing",
    description: "Концепция за собствен моден бранд",
    descriptionEn: "Concept for an independent fashion brand",
    status: "В разработка",
    category: "BRAND",
    image: "/projects/apx-clothing.webp",
    url: null,
  },
  {
    name: "APX Parfume",
    description: "Парфюмерия с продукти под бранда APX",
    descriptionEn: "Perfume store featuring APX-branded products",
    status: "В разработка",
    category: "BRAND",
    image: "/projects/apx-parfume.webp",
    url: null,
  },
  {
    name: "Неземен Рай",
    description: "Онлайн магазин за подаръци",
    descriptionEn: "Online gift store",
    status: "В разработка",
    category: "E-COMMERCE",
    image: "/projects/nezemen-rai.webp",
    url: null,
  },
  {
    name: "Делчеви – Мебели",
    description: "Концепция за сайт за мебелни решения",
    descriptionEn: "Website concept for furniture solutions",
    status: "Проект",
    category: "WEBSITE",
    image: "/projects/delchevi-mebeli.webp",
    url: null,
  },
  {
    name: "Dentalux Premium",
    description: "Премиум демо сайт за дентална клиника",
    descriptionEn: "Premium demo website for a dental clinic",
    status: "Демо",
    category: "WEBSITE",
    image: "/projects/dentalux-premium.webp",
    url: "https://dentalux-premium.vercel.app/",
  },
  {
    name: "APX Care",
    description:
      "Платформа за грижа и сигурност на възрастни хора и връзка с близките",
    descriptionEn: "Care and safety platform for older adults, connecting them with loved ones",
    status: "Проект",
    category: "PLATFORM",
    image: "/projects/apx-care.webp",
    url: null,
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
    name: "Около Мен",
    description: "Регионален бизнес каталог",
    descriptionEn: "Regional business directory",
    status: "Проект",
    category: "DIRECTORY",
    image: "/projects/okolo-men.webp",
    url: null,
  },
  {
    name: "APX Mobile",
    description: "Сайт за мобилни телефони и представяне на модели",
    descriptionEn: "Website showcasing mobile phones and models",
    status: "В разработка",
    category: "E-COMMERCE",
    image: "/projects/apx-mobile.webp",
    url: null,
  },
  {
    name: "APX Detailing",
    description: "Сайт за автомобилен детайлинг, услуги и галерия",
    descriptionEn: "Automotive detailing website, services and gallery",
    status: "В разработка",
    category: "WEBSITE",
    image: "/projects/apx-detailing.webp",
    url: null,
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
  "В разработка": "In development", "Проект": "Project", "Демо": "Demo",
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

export default function ProjectsGallery() {
  const { language } = useLanguage();
  const en = language === "en";
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  function move(direction: number) {
    const el = rail.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: direction * ((card?.offsetWidth ?? 300) + 20), behavior: "smooth" });
  }
  const [filter, setFilter] = useState("ВСИЧКИ");

  const shown =
    filter === "ВСИЧКИ"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section className={styles.section} id="projects">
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
            onClick={() => { setFilter(f); rail.current?.scrollTo({ left: 0, behavior: "instant" }); setPosition(0); }}
            aria-pressed={filter === f}
          >
            {en ? (f === "ВСИЧКИ" ? "ALL" : f) : categoryBg[f]}
          </button>
        ))}
      </div>

      <div className={styles.controls}>
        <span>{shown.length} {en ? (shown.length === 1 ? "PROJECT" : "PROJECTS") : "ПРОЕКТА"}</span>
        <div className={styles.arrows}>
          <button type="button" aria-label={en ? "Previous project" : "Предишен проект"} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label={en ? "Next project" : "Следващ проект"} onClick={() => move(1)}>→</button>
        </div>
      </div>
      <div className={styles.grid} ref={rail} tabIndex={0} aria-label={en ? "Portfolio" : "Портфолио"} onScroll={(e) => {
        const el = e.currentTarget;
        setPosition(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
      }}>
        {shown.map((project, index) => (
          <article
            className={styles.card}
            key={project.name}
          >
            <div className={styles.visual}>
              <ProjectImage project={project} en={en} />

              <span className={styles.status}>
                {en ? (statusEn[project.status] ?? project.status) : project.status}
              </span>
            </div>

            <div className={styles.info}>
              <span className={styles.index}>
                {String(index + 1).padStart(2, "0")}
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
          </article>
        ))}
      </div>

      <div className={styles.progress} aria-hidden="true"><span style={{ width: `${Math.max(8, position * 100)}%` }} /></div>
      <footer className={styles.footer}>
        © 2026 APX Technologies · {en ? "From idea to real solution." : "От идея към реално решение."}
      </footer>
    </section>
  );
}

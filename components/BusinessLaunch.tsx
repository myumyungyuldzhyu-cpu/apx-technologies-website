
"use client";

import { useLanguage } from "./LanguageProvider";
import styles from "./BusinessLaunch.module.css";

type IconName =
  | "monitor"
  | "handshake"
  | "headset"
  | "shield"
  | "gift"
  | "rocket"
  | "globe";

function LaunchIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    monitor: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
    handshake: (
      <>
        <path d="m2 12 4-7 5 2 3-1 8 6-4 7-5-3" />
        <path d="m6 5-4 7 6 6 3-2 2 2 3-2" />
        <path d="m11 7-4 4 3 2 4-3 5 5" />
      </>
    ),
    headset: (
      <>
        <path d="M3 13v-2a9 9 0 0 1 18 0v2" />
        <rect x="2" y="11" width="5" height="8" rx="2" />
        <rect x="17" y="11" width="5" height="8" rx="2" />
        <path d="M19 19c0 3-4 3-7 3" />
      </>
    ),
    shield: (
      <>
        <path d="m12 2 9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    gift: (
      <>
        <rect x="3" y="8" width="18" height="4" rx="1" />
        <path d="M5 12v9h14v-9M12 8v13" />
        <path d="M12 8H7.5a2.5 2.5 0 1 1 2.3-3.5L12 8Z" />
        <path d="M12 8h4.5a2.5 2.5 0 1 0-2.3-3.5L12 8Z" />
      </>
    ),
    rocket: (
      <>
        <path d="M12 15 9 12C13 4 17 2 22 2c0 5-2 9-10 13Z" />
        <circle cx="16" cy="8" r="2" />
        <path d="m9 12-5 1-2 5 7-2M12 15l-1 5 5-2 1-5M7 17l-4 4" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <ellipse cx="12" cy="12" rx="4" ry="10" />
        <path d="M2 12h20M4 6h16M4 18h16" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function BusinessLaunch() {
  const { language } = useLanguage();
  const en = language === "en";

  const benefits: {
    icon: IconName;
    text: string;
  }[] = [
    {
      icon: "monitor",
      text: en
        ? "Professional website"
        : "Професионален уебсайт",
    },
    {
      icon: "headset",
      text: en
        ? "Free initial consultation"
        : "Безплатна първоначална консултация",
    },
    {
      icon: "handshake",
      text: en
        ? "Individual approach"
        : "Индивидуален подход",
    },
    {
      icon: "shield",
      text: en
        ? "30 days of free support"
        : "30 дни безплатна поддръжка",
    },
  ];

  return (
    <section
      id="business-launch"
      className={styles.section}
    >
      <div className={styles.panel}>
        <div
          className={styles.art}
          aria-hidden="true"
        />

        <div className={styles.content}>
          <div className={styles.brand}>
            <span className={styles.logo}>
              AP<strong>X</strong>
            </span>

            <span className={styles.brandTitle}>
              BUSINESS LAUNCH
            </span>
          </div>

          <h2 className={styles.title}>
            {en
              ? "YOUR BUSINESS DESERVES"
              : "ТВОЯТ БИЗНЕС ЗАСЛУЖАВА"}
            <br />
            {en ? "A STRONG " : "СИЛНО "}
            <strong>
              {en ? "START." : "НАЧАЛО."}
            </strong>
          </h2>

          <p className={styles.description}>
            {en
              ? "Have a business idea but no digital presence yet? APX Business Launch is a dedicated solution for entrepreneurs in Bulgaria who want to turn their ideas into a successful online business."
              : "Имаш бизнес идея, но все още нямаш дигитално присъствие? APX Business Launch — специално решение за предприемачи в България, които искат да превърнат идеята си в успешен онлайн бизнес."}
          </p>

          <div className={styles.benefits}>
            {benefits.map((benefit) => (
              <div
                key={benefit.icon}
                className={styles.benefit}
              >
                <span className={styles.benefitIcon}>
                  <LaunchIcon name={benefit.icon} />
                </span>

                <span>{benefit.text}</span>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className={styles.cta}
          >
            <LaunchIcon name="rocket" />

            <span>
              {en
                ? "START WITH APX"
                : "СТАРТИРАЙ С APX"}
            </span>

            <span aria-hidden="true">→</span>
          </a>
        </div>

        <aside className={styles.bonus}>
          <div className={styles.bonusHeader}>
            <span className={styles.gift}>
              <LaunchIcon name="gift" />
            </span>

            <strong>
              {en ? "BONUS PACKAGE" : "БОНУС ПАКЕТ"}
            </strong>
          </div>

          <div className={styles.bonusBody}>
            <span
              className={styles.check}
              aria-hidden="true"
            >
              ✓
            </span>

            <div>
              <h3>
                {en
                  ? "Business guide"
                  : "Бизнес наръчник"}
              </h3>

              <span>
                {en
                  ? "Risk management"
                  : "Риск мениджмънт"}
              </span>

              <span>
                {en
                  ? "Communication"
                  : "Комуникация"}
              </span>

              <span>
                {en ? "Marketing" : "Маркетинг"}
              </span>
            </div>
          </div>
        </aside>

        <div className={styles.signature}>
          <div className={styles.signatureMessage}>
            <span className={styles.lightLine} />

            <div>
              <h3>
                {en
                  ? "WE DON'T JUST BUILD WEBSITES."
                  : "НИЕ НЕ ПРОСТО СЪЗДАВАМЕ САЙТОВЕ."}
              </h3>

              <strong>
                {en
                  ? "WE BUILD A BRIDGE TO YOUR FUTURE."
                  : "ИЗГРАЖДАМЕ МОСТ КЪМ ТВОЕТО БЪДЕЩЕ."}
              </strong>
            </div>

            <span className={styles.lightLine} />
          </div>

          <div className={styles.signatureBottom}>
            <span className={styles.slogan}>
              BUILT IN BULGARIA. THINKING GLOBAL.
            </span>

            <span className={styles.separator} />

            <a href="#home" className={styles.website}>
              <LaunchIcon name="globe" />
              www.apxtechnologies.dev
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

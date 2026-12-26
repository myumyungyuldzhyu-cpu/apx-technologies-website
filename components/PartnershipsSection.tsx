"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import styles from "./PartnershipsSection.module.css";

const PARTNER_URL = "https://www.nezemenray.shop";

const SPONSOR_FACEBOOK_URL =
  "https://www.facebook.com/p/IdealDom-Bulgaria-100076404750050/";

export default function PartnershipsSection() {
  const { language } = useLanguage();
  const t = (bg: string, en: string) => language === "en" ? en : bg;
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section
      className={styles.section}
      id="partnerships"
      aria-labelledby="partnerships-heading"
    >
      <div className={styles.backgroundGlow} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            APX TECHNOLOGIES
          </p>

          <h2 id="partnerships-heading">
            {t("Нашите", "Our")} <span>{t("партньори и спонсори", "partners and sponsors")}</span>
          </h2>

          <p>
            {t("Сътрудничество с бизнеси, които споделят нашите ценности — качество, доверие и развитие.", "Collaborating with businesses that share our values — quality, trust and growth.")}
          </p>
        </div>

        <div className={styles.collaborationGrid}>
          {/* ЛЯВО — НАШИТЕ ПАРТНЬОРИ */}
          <div className={styles.collaborationColumn}>
            <div className={styles.columnHeading}>
              <span className={styles.columnEyebrow}>
                PARTNERS
              </span>
              <h3>{t("Нашите партньори", "Our partners")}</h3>
            </div>

            <article className={styles.partnerCard}>
              <div className={styles.visual}>
                <img
                  className={styles.partnerImage}
                  src="/partners/nezemen-rai.png"
                  alt={t("Неземен Рай — магазин за персонализирани подаръци", "Nezemen Rai — personalised gift shop")}
                  loading="lazy"
                />
              </div>

              <div className={styles.content}>
                <span className={styles.partnerBadge}>
                  {t("✧ Официален партньор", "✧ Official partner")}
                </span>

                <div className={styles.partnerName}>
                  <div>
                    <h3>Неземен Рай</h3>
                    <p>{t("— ПОДАРЪЦИ СЪС СМИСЪЛ —", "— GIFTS WITH MEANING —")}</p>
                  </div>
                </div>

                <p className={styles.description}>
                  {t("Онлайн магазин за уникални и персонализирани подаръци, създадени с внимание към детайла. Открийте оригинални идеи за всеки повод — със стил, емоция и лично отношение. Онлайн магазинът е разработен от APX Technologies и вече приема поръчки.", "An online store for unique, personalised gifts crafted with attention to detail. Discover original ideas for every occasion — with style, emotion and a personal touch. The online store was developed by APX Technologies and is now accepting orders.")}
                </p>

                <div className={styles.features}>
                  <span>{t("♢ Персонални подаръци", "♢ Personalised gifts")}</span>
                  <span>{t("✧ Уникални идеи", "✧ Unique ideas")}</span>
                  <span>{t("♡ Лично отношение", "♡ Personal touch")}</span>
                </div>

                <div className={styles.actions}>
                  {PARTNER_URL ? (
                    <a
                      className={styles.primaryButton}
                      href={PARTNER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("Посети уебсайта ↗", "Visit website ↗")}
                    </a>
                  ) : (
                    <span
                      className={`${styles.primaryButton} ${styles.disabledButton}`}
                    >
                      {t("Уебсайтът скоро ↗", "Website coming soon ↗")}
                    </span>
                  )}

                  <button
                    className={styles.secondaryButton}
                    type="button"
                    onClick={() =>
                      setShowDetails((value) => !value)
                    }
                    aria-expanded={showDetails}
                  >
                    {showDetails
                      ? t("Скрий подробностите", "Hide details")
                      : t("Виж повече", "Learn more")}
                  </button>
                </div>

                {showDetails && (
                  <div className={styles.details}>
                    <strong>{t("За партньорството", "About the partnership")}</strong>
                    <p>
                      {t("APX Technologies и „Неземен Рай“ споделят стремеж към качествени решения, креативност и добро отношение към клиентите.", "APX Technologies and Nezemen Rai share a commitment to quality solutions, creativity and customer care.")}
                    </p>
                  </div>
                )}
              </div>
            </article>
          </div>

          {/* ДЯСНО — НАШИТЕ СПОНСОРИ */}
          <div className={styles.collaborationColumn}>
            <div className={styles.columnHeading}>
              <span className={styles.columnEyebrow}>
                SPONSORS
              </span>
              <h3>{t("Нашите спонсори", "Our sponsors")}</h3>
            </div>

            <article className={styles.sponsorCard}>
              <div className={styles.sponsorVisual}>
                <span className={styles.sponsorVisualLabel}>
                  OFFICIAL SPONSOR
                </span>

                <a
                  href={SPONSOR_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("Посети Facebook страницата на Идеал Дом България", "Visit Ideal Dom Bulgaria on Facebook")}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    maxWidth: "100%",
                    cursor: "pointer",
                  }}
                >
                  <img
                    className={styles.sponsorLogo}
                    src="/partners/ideal-dom-bulgaria.png"
                    alt={t("Идеал Дом България — спонсор на професионалното развитие на APX Technologies", "Ideal Dom Bulgaria — sponsor of APX Technologies professional development")}
                    loading="lazy"
                  />
                </a>

                <span className={styles.sponsorVisualCaption}>
                  {t("ИНВЕСТИЦИЯ В ЗНАНИЕТО", "INVESTING IN KNOWLEDGE")}
                </span>
              </div>

              <div className={styles.sponsorContent}>
                <span className={styles.sponsorBadge}>
                  {t("✦ Спонсор на обучението", "✦ Education sponsor")}
                </span>

                <h3 className={styles.sponsorName}>
                  <a
                    href={SPONSOR_FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("Идеал Дом България — Facebook", "Ideal Dom Bulgaria — Facebook")}
                    style={{
                      color: "inherit",
                      textDecoration: "none",
                    }}
                  >
                    Идеал Дом <span>България</span>
                  </a>
                </h3>

                <p className={styles.sponsorSubtitle}>
                  {t("СГЛОБЯЕМИ КЪЩИ И СЪВРЕМЕННИ РЕШЕНИЯ", "PREFABRICATED HOMES AND MODERN SOLUTIONS")}
                </p>

                <p className={styles.sponsorDescription}>
                  {t("Идеал Дом България подкрепя професионалното развитие на APX Technologies чрез спонсориране на обучения и придобиване на нови знания в областта на бизнес управлението.", "Ideal Dom Bulgaria supports the professional development of APX Technologies by sponsoring training and learning in business management.")}
                </p>

                <div className={styles.sponsorHighlight}>
                  <span className={styles.highlightIcon}>
                    🎓
                  </span>

                  <div>
                    <strong>
                      {t("Подкрепа за професионалното развитие", "Supporting professional development")}
                    </strong>
                    <p>
                      {t("Обучения и международни сертификати от International Business Management Institute (IBMI).", "Training and international certificates from the International Business Management Institute (IBMI).")}
                    </p>
                  </div>
                </div>

                <a
                  href={SPONSOR_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryButton}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    maxWidth: "100%",
                    marginTop: "22px",
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                  aria-label={t("Посети Facebook страницата на Идеал Дом България", "Visit Ideal Dom Bulgaria on Facebook")}
                >
                  {t("Посети Facebook страницата ↗", "Visit Facebook page ↗")}
                </a>

                <div className={styles.sponsorFooter}>
                  <span className={styles.sponsorFooterIcon}>
                    ✧
                  </span>
                  <p>
                    {t("Различни индустрии.", "Different industries.")}
                    <br />
                    <strong>{t("Обща визия за развитие.", "A shared vision for growth.")}</strong>
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* СТАНЕТЕ НАШ ПАРТНЬОР */}
        <div className={styles.joinCard}>
          <div className={styles.joinIcon} aria-hidden="true">
            🤝
          </div>

          <div className={styles.joinText}>
            <h3>{t("Станете наш партньор", "Become our partner")}</h3>
            <p>
              {t("Искате да развиваме заедно нови идеи и проекти? Свържете се с нас.", "Interested in developing new ideas and projects together? Get in touch.")}
            </p>
          </div>

          <a href="#contact" className={styles.joinButton}>
            {t("Свържи се с нас ↗", "Contact us ↗")}
          </a>
        </div>
      </div>
    </section>
  );
}
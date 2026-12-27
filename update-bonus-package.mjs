
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const tsxPath = "components/ProjectsGallery.tsx";
const cssPath = "components/ProjectsGallery.module.css";

let tsx = await fs.readFile(tsxPath, "utf8");
let css = await fs.readFile(cssPath, "utf8");

if (tsx.includes("bonusPackage?:")) {
  throw new Error("Bonus package already installed.");
}

function replaceRequired(source, search, replacement) {
  if (!source.includes(search)) {
    throw new Error("Expected code not found: " + search);
  }
  return source.replace(search, replacement);
}

// Enable bonus packages for selected projects.

tsx = replaceRequired(
  tsx,
  "caseStudyEn?: string;",
  `caseStudyEn?: string;
  bonusPackage?: boolean;`
);

tsx = replaceRequired(
  tsx,
  'caseStudy: "/case-studies/malki-usmivki-bg.pdf",',
  `caseStudy: "/case-studies/malki-usmivki-bg.pdf",
    bonusPackage: true,`
);

// Premium project card.

tsx = replaceRequired(
  tsx,
  "className={styles.card}",
  'className={`${styles.card} ${project.bonusPackage ? styles.signatureCard : ""}`}'
);

// Add two-column project information.

tsx = replaceRequired(
  tsx,
  '<div className={styles.info}>',
  `<div className={styles.info}>
              <div className={project.bonusPackage ? styles.signatureLayout : styles.standardLayout}>
                <div className={styles.projectDetails}>`
);

// Insert bonus package immediately above PDF.

tsx = replaceRequired(
  tsx,
  "{(project.caseStudy || project.caseStudyEn) && (",
  `</div>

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
                            {en ? "for growth and management" : "за развитие и управление"}
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {(project.caseStudy || project.caseStudyEn) && (`
);

// Premium bonus package styling.

css += `

/* APX SIGNATURE BONUS PACKAGE */

.standardLayout {
  display: flex;
  flex: 1;
  flex-direction: column;
}

.projectDetails {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.card.signatureCard {
  flex-basis: calc((100% - 60px) / 2);
  min-width: 460px;
  border-color: #58baff;
  border-radius: 12px;
  background:
    radial-gradient(
      ellipse at 90% 65%,
      #12395b88,
      transparent 60%
    ),
    linear-gradient(155deg, #102b49, #060d1c 75%);
  box-shadow:
    0 0 24px #168cff33,
    inset 0 0 18px #168cff18;
}

.signatureCard .visual {
  aspect-ratio: 16 / 9;
}

.signatureLayout {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: center;
  gap: 18px;
  flex: 1;
}

.signatureLayout .projectDetails {
  align-self: stretch;
}

.signatureLayout .projectDetails h3 {
  font-size: clamp(18px, 1.8vw, 26px);
  overflow-wrap: anywhere;
}

.signatureLayout .projectDetails p {
  line-height: 1.55;
}

.bonusPackage {
  position: relative;
  min-width: 0;
  padding: 14px 12px;
  margin-top: 15px;
  border: 1px solid transparent;
  border-radius: 13px;
  background:
    linear-gradient(145deg, #101e30, #07182e) padding-box,
    linear-gradient(
      130deg,
      #ffe3a2,
      #e7ae42 35%,
      #fff0b8 60%,
      #379dff 100%
    ) border-box;
  box-shadow:
    0 0 15px #e7ae4255,
    inset 0 0 12px #168fff22;
  animation: bonusGlow 4s ease-in-out infinite;
}

.bonusHeader {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: -28px;
  margin-bottom: 14px;
}

.giftIcon {
  flex-shrink: 0;
  color: #ffe2a1;
  filter: drop-shadow(0 0 7px #ffbd52);
  transform: rotate(-8deg);
}

.bonusTitle {
  display: block;
  flex: 1;
  padding: 9px 5px;
  border: 1px solid #6fcaff;
  border-radius: 9px;
  background: linear-gradient(145deg, #197bda, #06366f);
  color: #fff;
  text-align: center;
  font-size: clamp(10px, 1vw, 15px);
  font-weight: 800;
  letter-spacing: .025em;
  line-height: 1.2;
  transform: rotate(-4deg);
  box-shadow:
    0 0 12px #168fff66,
    0 -3px 12px #ffd26b66;
}

.bonusItems {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bonusItem {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bonusItem > div {
  min-width: 0;
}

.bonusCheck {
  display: grid;
  place-items: center;
  width: 25px;
  height: 25px;
  flex-shrink: 0;
  border-radius: 50%;
  color: #c6ffed;
  background: linear-gradient(145deg, #078c80, #034b49);
  box-shadow: 0 0 12px #00d9a333;
  font-size: 16px;
  font-weight: 700;
}

.bonusItem strong {
  display: block;
  color: #f5f8ff;
  font-size: 13px;
  line-height: 1.3;
}

.bonusItem small {
  display: block;
  margin-top: 3px;
  color: #b7c8df;
  font-size: 11px;
  line-height: 1.35;
}

.signatureCard .info .caseStudy {
  margin-top: 20px;
  padding: 15px 12px;
  border-color: #4b9edb;
  background: linear-gradient(135deg, #102b49, #07172d);
  box-shadow: inset 0 0 12px #168fff15;
}

@keyframes bonusGlow {
  0%, 100% {
    box-shadow:
      0 0 12px #e7ae4244,
      inset 0 0 12px #168fff22;
  }
  50% {
    box-shadow:
      0 0 22px #e7ae4288,
      inset 0 0 18px #168fff33;
  }
}

@media (max-width: 1000px) {
  .card.signatureCard {
    flex-basis: 65%;
    min-width: 420px;
  }
}

@media (max-width: 750px) {
  .card.signatureCard {
    flex-basis: 92%;
    min-width: 0;
  }
}

@media (max-width: 520px) {
  .card.signatureCard {
    flex-basis: 100%;
    min-width: 0;
  }

  .signatureCard .info {
    padding: 14px 10px;
  }

  .signatureLayout {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 9px;
  }

  .signatureLayout .projectDetails h3 {
    font-size: 17px;
  }

  .signatureLayout .projectDetails p {
    font-size: 12px;
    margin-bottom: 12px;
  }

  .bonusPackage {
    padding: 10px 7px;
  }

  .bonusHeader {
    gap: 4px;
    margin-top: -22px;
    margin-bottom: 10px;
  }

  .giftIcon {
    width: 25px;
    height: 25px;
  }

  .bonusTitle {
    font-size: 9px;
    padding: 7px 3px;
  }

  .bonusCheck {
    width: 19px;
    height: 19px;
    font-size: 12px;
  }

  .bonusItem {
    gap: 5px;
  }

  .bonusItem strong {
    font-size: 11px;
  }

  .bonusItem small {
    font-size: 10px;
  }

  .bonusItems {
    gap: 9px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bonusPackage {
    animation: none;
  }
}
`;

// Backup original files outside the project.

const backup = await fs.mkdtemp(
  path.join(os.tmpdir(), "apx-bonus-backup-")
);

await fs.copyFile(
  tsxPath,
  path.join(backup, "ProjectsGallery.tsx")
);

await fs.copyFile(
  cssPath,
  path.join(backup, "ProjectsGallery.module.css")
);

await fs.writeFile(tsxPath, tsx, "utf8");
await fs.writeFile(cssPath, css, "utf8");

console.log("");
console.log("====================================");
console.log(" APX SIGNATURE BONUS PACKAGE");
console.log(" Successfully installed.");
console.log(" BG / EN supported.");
console.log(" Backup: " + backup);
console.log("====================================");


import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const tsxPath = "components/ProjectsGallery.tsx";
const cssPath = "components/ProjectsGallery.module.css";

let tsx = await fs.readFile(tsxPath, "utf8");
let css = await fs.readFile(cssPath, "utf8");

const marker = "/* APX GLOBAL CLIENT BONUS */";

if (css.includes(marker)) {
  throw new Error("Global bonus already installed.");
}

const headingPattern =
  /<div\s+className=\{styles\.heading\}>/;

if (!headingPattern.test(tsx)) {
  throw new Error("Portfolio heading not found.");
}

// Update the existing project bonus description.

tsx = tsx.replaceAll(
  "за развитие и управление",
  "Риск мениджмънт, комуникация, маркетинг"
);

tsx = tsx.replaceAll(
  "for growth and management",
  "Risk management, communication, marketing"
);

// Add the global client bonus sticker.

const globalBonus = `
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

`;

tsx = tsx.replace(
  headingPattern,
  (match) => globalBonus + match
);

css += `

/* APX GLOBAL CLIENT BONUS */

.globalBonus {
  position: absolute;
  top: 48px;
  left: clamp(18px, 4.5vw, 80px);
  width: clamp(210px, 19vw, 290px);
  padding: 14px;
  border: 1px solid transparent;
  border-radius: 12px;
  background:
    linear-gradient(145deg, #10243c, #071426) padding-box,
    linear-gradient(
      135deg,
      #fff0bb,
      #dca642 35%,
      #ffe2a1 65%,
      #379dff
    ) border-box;
  box-shadow:
    0 0 18px #e7ae4244,
    inset 0 0 15px #168fff18;
  animation: globalBonusGlow 4s ease-in-out infinite;
  z-index: 2;
}

.globalBonusHeader {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: -26px;
  margin-bottom: 8px;
}

.globalGift {
  flex-shrink: 0;
  color: #ffe2a1;
  transform: rotate(-8deg);
  filter: drop-shadow(0 0 8px #ffbd52);
}

.globalBonusTitle {
  flex: 1;
  padding: 9px 5px;
  border: 1px solid #6fcaff;
  border-radius: 8px;
  background: linear-gradient(145deg, #197bda, #06366f);
  color: #fff;
  text-align: center;
  font-size: clamp(11px, 1vw, 16px);
  font-weight: 800;
  transform: rotate(-4deg);
  box-shadow:
    0 0 12px #168fff66,
    0 -3px 12px #ffd26b66;
}

.globalBonusSubtitle {
  text-align: center;
  color: #ffe2a1;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .12em;
  padding: 5px 0 10px;
  border-bottom: 1px solid #dca64244;
}

.globalBonusItems {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 0;
}

.globalBonusItem {
  display: flex;
  align-items: flex-start;
  gap: 9px;
}

.globalBonusCheck {
  display: grid;
  place-items: center;
  width: 23px;
  height: 23px;
  flex-shrink: 0;
  border-radius: 50%;
  background: linear-gradient(145deg, #078c80, #034b49);
  color: #c6ffed;
  font-size: 15px;
  font-weight: 700;
  box-shadow: 0 0 12px #00d9a333;
}

.globalBonusItem strong {
  display: block;
  color: #f5f8ff;
  font-size: 13px;
  line-height: 1.4;
}

.globalBonusItem small {
  display: block;
  color: #b7c8df;
  font-size: 11px;
  line-height: 1.5;
}

.globalBonusFooter {
  padding-top: 9px;
  border-top: 1px solid #dca64244;
  color: #ffe2a1;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: .05em;
  text-align: center;
}

@keyframes globalBonusGlow {
  0%, 100% {
    box-shadow:
      0 0 14px #e7ae4244,
      inset 0 0 15px #168fff18;
  }
  50% {
    box-shadow:
      0 0 25px #e7ae4277,
      inset 0 0 20px #168fff33;
  }
}

/* Keep the centered heading clear of the sticker. */

@media (min-width: 1251px) {
  .heading {
    max-width: min(850px, 48vw);
  }

  .section {
    padding-top: 64px;
  }
}

/* Tablet and mobile layout */

@media (max-width: 1250px) {
  .globalBonus {
    position: relative;
    top: auto;
    left: auto;
    width: 290px;
    max-width: 100%;
    margin: 0 auto 30px;
  }
}

@media (max-width: 520px) {
  .globalBonus {
    width: 100%;
    max-width: 320px;
  }

  .globalBonusTitle {
    font-size: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .globalBonus {
    animation: none;
  }
}
`;

// Backup original files outside the project.

const backup = await fs.mkdtemp(
  path.join(os.tmpdir(), "apx-global-bonus-")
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
console.log(" APX GLOBAL CLIENT BONUS - SUCCESS");
console.log(" Global bonus sticker installed.");
console.log(" Project bonus text updated.");
console.log(" BG / EN supported.");
console.log(" Backup: " + backup);
console.log("====================================");

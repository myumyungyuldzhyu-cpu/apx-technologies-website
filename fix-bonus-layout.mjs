
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const tsxPath = "components/ProjectsGallery.tsx";
const cssPath = "components/ProjectsGallery.module.css";

let tsx = await fs.readFile(tsxPath, "utf8");
let css = await fs.readFile(cssPath, "utf8");

const marker = "/* APX COMPACT BONUS LAYOUT */";

if (css.includes(marker)) {
  throw new Error("Compact layout already installed.");
}

const bonusPattern =
  /\{project\.bonusPackage && \(\s*<div className=\{styles\.bonusPackage\}>[\s\S]*?\n\s*\)\}/;

const bonusMatch = tsx.match(bonusPattern);

if (!bonusMatch) {
  throw new Error("Bonus package not found.");
}

const bonusBlock = bonusMatch[0];

tsx = tsx.replace(bonusBlock, "");

const pdfPattern =
  /\{\(project\.caseStudy \|\| project\.caseStudyEn\) && \([\s\S]*?<\/a>\s*\)\}/;

const pdfMatch = tsx.match(pdfPattern);

if (!pdfMatch) {
  throw new Error("PDF button not found.");
}

tsx = tsx.replace(
  pdfMatch[0],
  `<div className={styles.projectExtras}>
                ${pdfMatch[0]}

                ${bonusBlock}
              </div>`
);

css += `

/* APX COMPACT BONUS LAYOUT */

/* Restore original card dimensions */

.card.signatureCard {
  flex-basis: calc((100% - 60px) / 4);
  min-width: 230px;
  border-radius: 8px;
}

.signatureCard .visual {
  aspect-ratio: 16 / 10;
}

.signatureCard .info {
  padding: 18px;
}

/* Restore original project information */

.signatureLayout {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  flex: 1;
}

.signatureLayout .projectDetails h3 {
  font-size: 20px;
}

.signatureLayout .projectDetails p {
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 18px;
}

/* PDF and bonus package side by side */

.projectExtras {
  display: flex;
  align-items: stretch;
  gap: 8px;
}

.projectExtras:empty {
  display: none;
}

.signatureCard .projectExtras {
  display: grid;
  grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
  gap: 9px;
  margin-top: 20px;
}

.signatureCard .info .caseStudy {
  margin: 0;
  padding: 9px;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 7px;
}

.signatureCard .caseStudyText strong {
  font-size: 11px;
  line-height: 1.35;
}

.signatureCard .caseStudyText small {
  font-size: 9px;
}

.signatureCard .caseStudy > span:last-child {
  align-self: flex-end;
}

/* Compact premium bonus sticker */

.bonusPackage {
  margin: 0;
  padding: 9px 7px;
  border-radius: 9px;
}

.bonusHeader {
  gap: 4px;
  margin-top: -17px;
  margin-bottom: 10px;
}

.giftIcon {
  width: 23px;
  height: 23px;
}

.bonusTitle {
  font-size: 9px;
  padding: 6px 3px;
  border-radius: 5px;
  letter-spacing: 0;
}

.bonusItems {
  gap: 8px;
}

.bonusItem {
  gap: 5px;
}

.bonusCheck {
  width: 16px;
  height: 16px;
  font-size: 11px;
}

.bonusItem strong {
  font-size: 10px;
  line-height: 1.3;
}

.bonusItem small {
  font-size: 9px;
  line-height: 1.3;
  margin-top: 2px;
}

/* Original responsive card sizes */

@media (max-width: 1000px) {
  .card.signatureCard {
    flex-basis: calc((100% - 40px) / 3);
    min-width: 230px;
  }
}

@media (max-width: 750px) {
  .card.signatureCard {
    flex-basis: calc((100% - 20px) / 2);
    min-width: 230px;
  }
}

@media (max-width: 520px) {
  .card.signatureCard {
    flex-basis: 85%;
    min-width: 0;
  }

  .signatureCard .info {
    padding: 14px 12px;
  }

  .signatureCard .projectExtras {
    gap: 7px;
  }
}

@media (max-width: 360px) {
  .signatureCard .projectExtras {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
}
`;

const backup = await fs.mkdtemp(
  path.join(os.tmpdir(), "apx-compact-bonus-")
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
console.log(" APX COMPACT BONUS - SUCCESS");
console.log(" Original card sizes restored.");
console.log(" PDF and bonus positioned together.");
console.log(" Backup: " + backup);
console.log("====================================");

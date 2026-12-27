
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const tsxPath = "components/ProjectsGallery.tsx";
const cssPath = "components/ProjectsGallery.module.css";
const pdfPath = "public/case-studies/malki-usmivki-bg.pdf";

await fs.access(pdfPath);

let tsx = await fs.readFile(tsxPath, "utf8");
let css = await fs.readFile(cssPath, "utf8");

const backup = await fs.mkdtemp(
  path.join(os.tmpdir(), "apx-pdf-backup-")
);

await fs.copyFile(
  tsxPath,
  path.join(backup, "ProjectsGallery.tsx")
);

await fs.copyFile(
  cssPath,
  path.join(backup, "ProjectsGallery.module.css")
);

if (!tsx.includes("caseStudy?: string")) {
  const pattern = /url:\s*string\s*\|\s*null\s*;/;

  if (!pattern.test(tsx)) {
    throw new Error("Project type not found");
  }

  tsx = tsx.replace(
    pattern,
    `url: string | null;
  caseStudy?: string;
  caseStudyEn?: string;`
  );
}

if (!tsx.includes('caseStudy: "/case-studies/malki-usmivki-bg.pdf"')) {
  const pattern =
    /url:\s*"https:\/\/www\.malkiusmivki\.com\/?"\s*,/;

  if (!pattern.test(tsx)) {
    throw new Error("Malki Usmivki URL not found");
  }

  tsx = tsx.replace(
    pattern,
    `url: "https://www.malkiusmivki.com",
    caseStudy: "/case-studies/malki-usmivki-bg.pdf",`
  );
}

if (!tsx.includes("className={styles.caseStudy}")) {
  const pattern = /<\/div>\s*<\/article>/;

  if (!pattern.test(tsx)) {
    throw new Error("Project card not found");
  }

  tsx = tsx.replace(
    pattern,
    `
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
            </div>
          </article>`
  );
}

if (!css.includes("/* APX CASE STUDIES */")) {
  css += `

/* APX CASE STUDIES */

.info .caseStudy {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 16px;
  padding: 12px;
  border: 1px solid #3976a8;
  border-radius: 6px;
  background: linear-gradient(135deg, #102b49, #081426);
  color: #b9dfff;
  text-decoration: none;
  transition: background .25s, border-color .25s, box-shadow .25s;
}

.caseStudy svg {
  flex-shrink: 0;
  color: #82b4ff;
}

.caseStudyText {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.caseStudyText strong {
  font-size: 12px;
  line-height: 1.4;
}

.caseStudyText small {
  color: #8ca5c5;
  font-size: 10px;
  font-weight: 400;
  line-height: 1.4;
}

.info .caseStudy:hover {
  background: linear-gradient(135deg, #164575, #10233d);
  border-color: #8ad8ff;
  box-shadow: 0 0 18px #168cff33;
  color: #ffffff;
}

@media (prefers-reduced-motion: reduce) {
  .info .caseStudy {
    transition: none;
  }
}
`;
}

await fs.writeFile(tsxPath, tsx, "utf8");
await fs.writeFile(cssPath, css, "utf8");

console.log("");
console.log("====================================");
console.log(" APX CASE STUDIES - SUCCESS");
console.log(" PDF button added successfully.");
console.log(" Backup: " + backup);
console.log("====================================");

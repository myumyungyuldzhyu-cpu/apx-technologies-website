
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const tsxPath = "components/WelcomeHero.tsx";
const cssPath = "components/WelcomeHero.module.css";

await fs.access("components/AnimatedFlag.tsx");
await fs.access("public/redesign/hero-background.png");

let tsx = await fs.readFile(tsxPath, "utf8");
let css = await fs.readFile(cssPath, "utf8");

const backup = await fs.mkdtemp(
  path.join(os.tmpdir(), "apx-flag-backup-")
);

await fs.copyFile(
  tsxPath,
  path.join(backup, "WelcomeHero.tsx")
);

await fs.copyFile(
  cssPath,
  path.join(backup, "WelcomeHero.module.css")
);

if (!tsx.includes('import AnimatedFlag from')) {
  tsx = tsx.replace(
    '"use client";',
    '"use client";\n\nimport AnimatedFlag from "./AnimatedFlag";'
  );
}

if (!tsx.includes("<AnimatedFlag")) {
  const pattern =
    /<div\s+className=\{styles\.art\}\s+aria-hidden="true"\s*\/>/;

  if (!pattern.test(tsx)) {
    throw new Error("Hero background element not found.");
  }

  tsx = tsx.replace(
    pattern,
    `<div className={styles.art} aria-hidden="true">
        <AnimatedFlag />
      </div>`
  );
}

if (!css.includes("/* APX FLAG ANIMATION */")) {
  css += `

/* APX FLAG ANIMATION */

.animatedFlag {
  position: absolute;
  display: block;
  pointer-events: none;
  user-select: none;
  height: 112%;
  width: auto;
  max-width: none;
  aspect-ratio: 1648 / 928;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  overflow: hidden;
}

@media (max-width: 900px) {
  .animatedFlag {
    height: 100%;
    right: auto;
    left: 65%;
    top: 50%;
    transform: translate(-65%, -50%);
  }
}

@media (max-width: 640px) {
  .animatedFlag {
    height: 400px;
    right: auto;
    left: 60%;
    top: 80px;
    transform: translateX(-60%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .animatedFlag {
    display: none;
  }
}
`;
}

await fs.writeFile(tsxPath, tsx, "utf8");
await fs.writeFile(cssPath, css, "utf8");

console.log("");
console.log("====================================");
console.log(" APX FLAG ANIMATION - SUCCESS");
console.log(" Original design preserved.");
console.log(" Backup: " + backup);
console.log("====================================");
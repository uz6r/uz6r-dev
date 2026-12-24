// Builds the resume and CV PDFs from data/experience.ts and data/resume.ts.
//
//   pnpm resume                 public copies, without phone or email, into public/
//   RESUME_CONTACT="a | b" RESUME_OUT=dir pnpm resume
//                               private copies with those contact details, into dir
//
// Needs Chrome or Chromium. Set CHROME_PATH if it is not at the default path.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");

// The data files use the app's "@/" alias.
registerHooks({
    resolve: (specifier, context, next) =>
        specifier.startsWith("@/")
            ? next(pathToFileURL(path.join(root, `${specifier.slice(2)}.ts`)).href, context)
            : next(specifier, context),
});

const { experience } = await import("../data/experience.ts");
const { resume } = await import("../data/resume.ts");
const posts = JSON.parse(readFileSync(path.join(root, "content/posts.json"), "utf8"));
const { site } = await import("../data/site.ts");

const contact = process.env.RESUME_CONTACT;
if (contact && !process.env.RESUME_OUT) {
    throw new Error("Set RESUME_OUT too, so contact details are not written to public/.");
}
const outDir = path.resolve(process.env.RESUME_OUT ?? path.join(root, "public"));
const chrome = process.env.CHROME_PATH ?? "/usr/bin/google-chrome";

const esc = (text) =>
    text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// Stops short hyphenated words such as "e-invoicing" from splitting across lines.
const keepHyphens = (html) => html.replace(/[\w.]+(?:-[\w.]+)+/g, '<span class="nb">$&</span>');
const list = (items) =>
    `<ul>${items.map((item) => `<li>${keepHyphens(esc(item))}</li>`).join("")}</ul>`;
// Sections stay on one page, except experience, which breaks between jobs.
const section = (title, body, flow = false) =>
    `<section${flow ? ' class="flow"' : ""}><h2>${title}</h2>${body}</section>`;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// "Apr 2023 – May 2026" becomes "04/2023 - 05/2026".
const numericDate = (text) =>
    text
        .replace(
            /([A-Z][a-z]{2}) (\d{4})/g,
            (_, month, year) => `${String(MONTHS.indexOf(month) + 1).padStart(2, "0")}/${year}`
        )
        .replace("–", "-");

const entry = ({ employer, name, place, date, role, body }) =>
    `<div class="entry"><div class="row"><h3>${employer ? `<i>${esc(employer)} - Client: </i>` : ""}${esc(name)}${place ? ` - <span>${esc(place)}</span>` : ""}</h3><p>${numericDate(date)}</p></div><p class="role">${esc(role)}</p>${body}</div>`;

const { onePage, fullCv } = resume;

const jobs = (isCv) =>
    experience
        .filter(({ id }) => isCv || onePage.highlights[id])
        .map(({ id, role, company, period, summary, highlights = [], skills }) =>
            entry({
                employer: resume.employers[id],
                name: company.toUpperCase(),
                place: resume.locations[id],
                date: period,
                role,
                body: isCv
                    ? `${summary ? `<p>${esc(summary)}</p>` : ""}${list([...highlights, ...(fullCv.highlights[id] ?? [])])}${skills ? `<p><b>Technologies:</b> ${esc(skills.join(", "))}</p>` : ""}`
                    : list(onePage.highlights[id].map((i) => highlights[i])),
            })
        )
        .join("");

// One column, standard headings and plain text, so applicant tracking systems can read it.
const render = (isCv) => {
    const { education, project, links } = resume;
    const contacts = [
        esc(resume.location),
        ...(contact ? contact.split("|").map((part) => esc(part.trim())) : []),
        ...links
            .slice(0, contact ? 2 : 3)
            .map(({ label, href }) => `<a href="${href}">${label}</a>`),
    ];

    return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${site.name} - ${isCv ? "CV" : "Resume"}</title><style>
@page { size: A4; margin: ${isCv ? "12.7mm" : "10mm 13mm"}; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: ${isCv ? "11pt/1.28" : "9.9pt/1.2"} "Times New Roman", "Liberation Serif", serif; color: #000; }
a { color: inherit; text-decoration: none; }
header { text-align: center; }
h1 { font-size: 17pt; line-height: 1.2; text-transform: uppercase; }
section { margin-top: ${isCv ? "10pt" : "6pt"}; }
h2 { font-size: 10.5pt; text-transform: uppercase; border-bottom: 0.75pt solid #000; margin-bottom: 4pt; break-after: avoid; }
.entry + .entry { margin-top: ${isCv ? "8pt" : "5pt"}; }
.row { display: flex; justify-content: space-between; gap: 12pt; break-after: avoid; }
h3 { font-size: inherit; }
h3 i { font-weight: 400; font-style: normal; }
h3 span { font-weight: 400; font-style: italic; }
.role { font-weight: 700; font-style: italic; break-after: avoid; }
ul { padding-left: 14pt; }
p, li { text-wrap: pretty; }
li, .entry, section { break-inside: avoid; }
.flow { break-inside: auto; }
.nb { white-space: nowrap; }
li::marker { content: "▪  "; }
</style></head><body>
<header><h1>${site.name}</h1><p>${contacts.join(" | ")}</p></header>
${section("Professional Summary", `<p>${esc(isCv ? resume.summary : onePage.summary)}</p>`)}
${section("Professional Experience", jobs(isCv), true)}
${isCv ? section("Projects", `<div class="entry"><p><b>${project.name}</b> (<a href="${project.url}">${project.url.replace("https://", "")}</a>)</p><p>${esc(project.text)}</p>${list(fullCv.project)}</div>`) : ""}
${section(
    "Education",
    entry({
        name: education.school,
        place: education.campus,
        date: education.date,
        role: education.award,
        body: list(isCv ? education.notes : education.notes.slice(0, 1)),
    })
)}
${section(
    "Skills",
    list([
        ...(isCv ? resume.skills : onePage.skills).map(({ group, items }) => `${group}: ${items}`),
        `Languages (Spoken): ${resume.spoken}`,
    ])
)}
${
    isCv
        ? section(
              "Writing",
              list(posts.map(({ title, published }) => `${title} (${published.slice(0, 4)})`)) +
                  `<p><a href="${site.url}/blog">uzairzahari.com/blog</a></p>`
          ) +
          section("Running", list(fullCv.running)) +
          section("Interests", list(resume.interests))
        : ""
}
</body></html>`;
};

mkdirSync(outDir, { recursive: true });
const temp = mkdtempSync(path.join(tmpdir(), "resume-"));
try {
    for (const kind of ["resume", "cv"]) {
        const html = path.join(temp, `${kind}.html`);
        const pdf = path.join(outDir, path.basename(resume.files[kind]));
        writeFileSync(html, render(kind === "cv"));
        execFileSync(
            chrome,
            ["--headless", "--no-sandbox", "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, html],
            { stdio: "ignore" }
        );
        console.log(pdf);
    }
} finally {
    rmSync(temp, { recursive: true, force: true });
}

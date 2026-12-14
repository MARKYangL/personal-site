// Builds two PDFs from resume.html:
//   ../resume.pdf          public, served by the site: LinkedIn, site and GitHub only
//   Yang_Li_Resume.pdf     private, for applications: adds the line in contact.private.txt
// contact.private.txt (phone | email | city) and the private PDF are git-ignored.
// Run from anywhere: node resume/build.js   (needs Playwright; the font is Carlito, Calibri-compatible)
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const tpl = fs.readFileSync(path.join(__dirname, "resume.html"), "utf8");
const link = (url, text) => `<a href="${url}">${text}</a>`;
const li = link("https://www.linkedin.com/in/yang-li-836444268/", "linkedin.com/in/yang-li-836444268");
const site = link("https://markyangl.github.io/personal-site/", "markyangl.github.io/personal-site");
const gh = link("https://github.com/MARKYangL", "github.com/MARKYangL");

const versions = [{ out: path.join(__dirname, "..", "resume.pdf"), contact: `${li} | ${site} | ${gh}`, la: "" }];
const contactFile = path.join(__dirname, "contact.private.txt");
if (fs.existsSync(contactFile)) {
  const priv = fs.readFileSync(contactFile, "utf8").trim();
  versions.push({ out: path.join(__dirname, "Yang_Li_Resume.pdf"), contact: `${priv} | ${li} | ${site}`, la: "Los Angeles, CA · " });
} else {
  console.log("contact.private.txt not found: building the public PDF only");
}

(async () => {
  const browser = await chromium.launch();
  for (const v of versions) {
    const page = await browser.newPage();
    await page.setContent(tpl.replace("%%CONTACT%%", v.contact).replace("%%LA%%", v.la), { waitUntil: "load" });
    await page.pdf({ path: v.out, format: "Letter", printBackground: true, preferCSSPageSize: true });
    await page.close();
    console.log("wrote", path.relative(process.cwd(), v.out));
  }
  await browser.close();
})();

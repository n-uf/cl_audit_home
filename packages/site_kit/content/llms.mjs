// The text of /llms.txt: a plain-text summary of a site for AI tools, then every page with its address and a line about
// it. This file imports no Astro module and no site file: the summary, the pages and the sections come in as arguments,
// and the site's route wraps the text in a Response.

/**
 * @typedef {{ path: string, title: string, description: string }} LlmsPage
 * One page: its site path, its title and a line about it.
 * @typedef {object} LlmsSection
 * @property {string} heading the section's heading, e.g. "Use cases"
 * @property {LlmsPage} index the section's index page (listed first)
 * @property {LlmsPage[]} pages the section's pages
 * @property {boolean} [always] list the section even when it has no page (default: a section with no page is left out)
 */

/**
 * @param {object} options
 * @param {string} options.site the site's origin (no trailing slash); every page's address is the origin plus its path
 * @param {string} options.name the site's name, the top heading
 * @param {string} options.summary the summary sentence(s), quoted under the heading
 * @param {LlmsPage[]} options.pages the fixed pages
 * @param {LlmsSection[]} [options.sections] the content sections, in order
 * @returns {string} the whole file, ending with a newline
 */
export function llmsTxt({ site, name, summary, pages, sections = [] }) {
  const line = (/** @type {LlmsPage} */ p) => `- [${p.title}](${site}${p.path}): ${p.description}`;
  const out = [`# ${name}`, "", `> ${summary}`, "", "## Pages", "", ...pages.map(line)];
  for (const s of sections) {
    if (s.pages.length === 0 && !s.always) continue;
    out.push("", `## ${s.heading}`, "", line(s.index), ...s.pages.map(line));
  }
  return out.join("\n") + "\n";
}

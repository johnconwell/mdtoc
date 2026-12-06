export interface Heading {
  level: number;
  text: string;
  slug: string;
}

const ATX_HEADING = /^ {0,3}(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/;
const FENCE = /^ {0,3}(`{3,}|~{3,})/;

/** Collects ATX headings from Markdown, skipping fenced code blocks. */
export function parseHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  const seen = new Map<string, number>();
  let fence: string | undefined;

  for (const line of markdown.split(/\r?\n/)) {
    const fenceMatch = FENCE.exec(line);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (fence === undefined) {
        fence = marker;
      } else if (marker[0] === fence[0] && marker.length >= fence.length) {
        fence = undefined;
      }
      continue;
    }
    if (fence !== undefined) {
      continue;
    }

    const match = ATX_HEADING.exec(line);
    if (!match) {
      continue;
    }
    const text = match[2].trim();
    const base = slugify(text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    headings.push({
      level: match[1].length,
      text,
      slug: count === 0 ? base : `${base}-${count}`,
    });
  }
  return headings;
}

/** GitHub-style anchor slug: lowercase, punctuation removed, spaces to hyphens. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s/g, '-');
}

/** Builds a nested Markdown list linking to each heading. */
export function buildToc(markdown: string, eol = '\n'): string {
  const headings = parseHeadings(markdown);
  if (headings.length === 0) {
    return '';
  }
  const minLevel = Math.min(...headings.map((h) => h.level));
  return headings
    .map((h) => `${'  '.repeat(h.level - minLevel)}- [${h.text}](#${h.slug})`)
    .join(eol);
}

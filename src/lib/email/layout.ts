/**
 * Shared, email-client-safe HTML scaffolding (tables + inline styles) in the
 * site's "Blush & Berry" style (src/app/globals.css). Templates in this folder
 * compose these helpers.
 */

/**
 * The site's palette as plain hex: email clients ignore CSS variables. Same
 * pairs and contrast as the website: berry on blush for the page around the
 * card, berry on warm white inside it.
 */
export const EMAIL_COLORS = {
  page: "#f7e9e6", // blush background around the card
  brand: "#4a1e33", // "Garry Hair Artist" on the page (11.6:1)
  footer: "#7a4659", // footer text on the page (6.2:1)
  card: "#fffcfb", // warm-white card
  text: "#5b2340", // body text, headings, buttons (11.7:1 on the card)
  muted: "#76505e", // labels and secondary text (6.7:1 on the card)
  line: "#c6a1ab", // dashed row dividers
  soft: "#fbf0ee", // tinted inset, e.g. a quoted message (text 10.7:1)
} as const;

const C = EMAIL_COLORS;

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const FONT = "'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace";
/** The site's heading face; most inboxes fall back to Georgia, which keeps the look. */
const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";

export type DetailRow = { label: string; value: string };

/** Two-column key/value table, e.g. Service / Date / Time. Values are escaped. */
export function detailsTable(rows: DetailRow[]): string {
  const body = rows
    .map(
      (row) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px dashed ${C.line};font:12px/1.5 ${FONT};letter-spacing:.08em;text-transform:uppercase;color:${C.muted};width:38%;vertical-align:top;">${escapeHtml(row.label)}</td>
        <td style="padding:10px 0;border-bottom:1px dashed ${C.line};font:14px/1.5 ${FONT};color:${C.text};vertical-align:top;">${escapeHtml(row.value).replaceAll("\n", "<br>")}</td>
      </tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:8px 0 24px;">${body}</table>`;
}

/**
 * Berry call-to-action button. The padding is drawn as same-colour borders on
 * the link: Outlook on Windows ignores padding on links but keeps borders, so
 * it shows the full button too. Elsewhere the whole button stays clickable.
 */
export function button(label: string, href: string): string {
  return `
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;">
    <tr><td style="background:${C.text};">
      <a href="${escapeHtml(href)}" style="display:inline-block;border-top:14px solid ${C.text};border-bottom:14px solid ${C.text};border-left:22px solid ${C.text};border-right:22px solid ${C.text};font:13px/1 ${FONT};letter-spacing:.08em;text-transform:uppercase;color:${C.card};text-decoration:none;">${escapeHtml(label)}</a>
    </td></tr>
  </table>`;
}

export function paragraph(text: string): string {
  return `<p style="margin:0 0 16px;font:14px/1.7 ${FONT};color:${C.text};">${escapeHtml(text)}</p>`;
}

export function mutedParagraph(text: string): string {
  return `<p style="margin:0 0 12px;font:12px/1.7 ${FONT};color:${C.muted};">${escapeHtml(text)}</p>`;
}

/**
 * Wraps body HTML in the branded shell. `preheader` is the inbox preview text.
 * `heading` and `preheader` are escaped; `bodyHtml` must already be safe.
 */
export function emailLayout(options: {
  preheader: string;
  heading: string;
  bodyHtml: string;
  footerLines?: string[];
}): string {
  const footer = (options.footerLines ?? [])
    .map((line) => `<div>${escapeHtml(line)}</div>`)
    .join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${escapeHtml(options.heading)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(options.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};">
  <tr><td align="center" style="padding:32px 12px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
      <tr><td style="padding:0 0 20px;font:500 28px/1 ${SERIF};color:${C.brand};">Garry Hair Artist</td></tr>
      <tr><td style="background:${C.card};padding:32px 28px;">
        <h1 style="margin:0 0 20px;font:500 26px/1.25 ${SERIF};color:${C.text};">${escapeHtml(options.heading)}</h1>
        ${options.bodyHtml}
      </td></tr>
      <tr><td style="padding:20px 4px 0;font:11px/1.7 ${FONT};color:${C.footer};">${footer}</td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

// Not listed (spec SITE-8): crawlers may read the pages, so they see each page's noindex; Content
// Signals (contentsignals.org) say no to search, AI answers and training as data. No sitemap.
export function GET(): Response {
  return new Response(
    ['User-agent: *', 'Content-Signal: search=no, ai-input=no, ai-train=no', 'Allow: /', ''].join(
      '\n',
    ),
  );
}

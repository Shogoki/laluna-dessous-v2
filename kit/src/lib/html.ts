// Only server-rendered HTML needs this: the browser's DOM already copes with
// malformed markup during client-side rendering, so keep parse5 out of the
// client bundle.
const parse5 = import.meta.env.SSR ? await import('parse5') : undefined;

/**
 * Re-serializes CMS HTML the way a browser would parse it. Malformed content
 * (e.g. a stray `</div>` in a page) would otherwise close the surrounding
 * markup, break out of the app root and make hydration render the page twice.
 */
export function normalizeHtml(html: string | undefined): string {
	if (!html) return '';
	return parse5 ? parse5.serialize(parse5.parseFragment(html)) : html;
}

/**
 * Google Tag Manager.
 *
 * This is the container id, not a GA4 measurement id — the GA4 tag (or tags)
 * live inside the container, so analytics changes ship from GTM without a
 * rebuild here. The id is public: it appears in every page's HTML.
 *
 * `PUBLIC_GTM_ID` overrides it, so a fork or a preview build can point at a
 * different container. An empty id emits no tag at all.
 */
const fromEnv = import.meta.env.PUBLIC_GTM_ID ?? '';

/** Fallback container id, used when `PUBLIC_GTM_ID` is not set. */
const FALLBACK_ID = 'GTM-M2K7L4TM';

export const GTM_ID = (fromEnv.trim() || FALLBACK_ID).trim();

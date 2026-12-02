import { useEffect } from 'react';
import { SITE_URL } from '../config';
import { SITE } from '../content/site';

export interface PageMeta {
  title?: string;
  description?: string;
  path?: string;
}

const DEFAULT_TITLE = 'Axiom Operations | Revenue operations and fractional AI engineering';

function ensure(selector: string, create: () => HTMLElement): HTMLElement {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  const el = ensure(`meta[${attr}="${key}"]`, () => {
    const meta = document.createElement('meta');
    meta.setAttribute(attr, key);
    return meta;
  });
  el.setAttribute('content', content);
}

/** Sets the document title, description, Open Graph text and canonical link for a page. */
export function usePageMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    // A title that already names the site is not given the name a second time.
    const fullTitle = !title ? DEFAULT_TITLE : title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
    document.title = fullTitle;
    const text = description ?? SITE.description;
    setMeta('name', 'description', text);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', text);
    const canonical = ensure('link[rel="canonical"]', () => {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      return link;
    });
    // A page that names no path is canonical at its own address, never at the homepage's.
    canonical.setAttribute('href', `${SITE_URL}${path ?? window.location.pathname}`);
  }, [title, description, path]);
}

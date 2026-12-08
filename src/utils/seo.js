import { useEffect } from 'react';
import { getSeo, siteName, siteUrl } from '../data/seo';

const MANAGED = 'data-seo-managed';

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(
    `meta[${attrName}="${attrValue}"][${MANAGED}]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    el.setAttribute(MANAGED, 'true');
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attrName, attrValue) {
  document.head
    .querySelectorAll(`meta[${attrName}="${attrValue}"][${MANAGED}]`)
    .forEach((el) => el.remove());
}

function upsertCanonical(href) {
  let el = document.head.querySelector(`link[rel="canonical"][${MANAGED}]`);
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    el.setAttribute(MANAGED, 'true');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function replaceJsonLd(blocks) {
  document.head
    .querySelectorAll(`script[type="application/ld+json"][${MANAGED}]`)
    .forEach((el) => el.remove());
  blocks.forEach((block) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute(MANAGED, 'true');
    script.textContent = JSON.stringify(block);
    document.head.appendChild(script);
  });
}

export function usePageMeta(path = '/') {
  useEffect(() => {
    const seo = getSeo(path);
    document.title = seo.title;

    if (seo.description) {
      upsertMeta('name', 'description', seo.description);
    } else {
      removeMeta('name', 'description');
    }

    if (seo.robots) {
      upsertMeta('name', 'robots', seo.robots);
    } else {
      removeMeta('name', 'robots');
    }

    upsertMeta('name', 'author', 'Aman Ullah');
    upsertCanonical(seo.canonical);

    const image = seo.ogImage.startsWith('http')
      ? seo.ogImage
      : `${siteUrl}${seo.ogImage}`;

    upsertMeta('property', 'og:type', seo.ogType || 'website');
    upsertMeta('property', 'og:site_name', siteName);
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonical || `${siteUrl}${path}`);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', seo.title);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', image);
    upsertMeta('name', 'twitter:image:alt', seo.title);

    replaceJsonLd(seo.jsonLd);
  }, [path]);
}

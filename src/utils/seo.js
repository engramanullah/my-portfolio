import { useEffect } from 'react';
import { profile } from '../data/profile';

function setMetaAttr(selector, attrName, attrValue, tagName = 'meta', createAttrs = {}) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement(tagName);
    Object.entries(createAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(attrName, attrValue);
}

export function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title.includes(profile.name)
      ? title
      : `${title} | ${profile.name}`;
    const canonicalUrl = `${profile.siteUrl.replace(/\/$/, '')}${path === '/' ? '/' : path}`;

    document.title = fullTitle;

    if (description) {
      setMetaAttr('meta[name="description"]', 'content', description, 'meta', {
        name: 'description',
      });
      setMetaAttr('meta[property="og:description"]', 'content', description, 'meta', {
        property: 'og:description',
      });
      setMetaAttr('meta[name="twitter:description"]', 'content', description, 'meta', {
        name: 'twitter:description',
      });
    }

    setMetaAttr('meta[property="og:title"]', 'content', fullTitle, 'meta', {
      property: 'og:title',
    });
    setMetaAttr('meta[name="twitter:title"]', 'content', fullTitle, 'meta', {
      name: 'twitter:title',
    });
    setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl, 'meta', {
      property: 'og:url',
    });
    setMetaAttr('link[rel="canonical"]', 'href', canonicalUrl, 'link', {
      rel: 'canonical',
    });
  }, [title, description, path]);
}

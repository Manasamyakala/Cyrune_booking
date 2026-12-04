import React, { useEffect } from 'react';
import { BRAND } from '../data/cyruneData';

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
  includeOrgSchema?: boolean;
}

export const PageMeta: React.FC<PageMetaProps> = ({
  title,
  description,
  path,
  includeOrgSchema = false,
}) => {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', `${BRAND.domain}${path}`);
    setMeta('meta[property="og:image"]', 'property', 'og:image', `${BRAND.domain}/og-image.png`);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', `${BRAND.domain}/og-image.png`);

    const existingLd = document.getElementById('cyrune-org-jsonld');
    if (includeOrgSchema) {
      const script = existingLd || document.createElement('script');
      script.id = 'cyrune-org-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Cyrune',
        url: BRAND.domain,
        email: BRAND.email,
        description: BRAND.oneLiner,
        founders: [
          { '@type': 'Person', name: 'John Kothapalli' },
          { '@type': 'Person', name: 'Prudvini Naidu' },
        ],
      });
      if (!existingLd) {
        document.head.appendChild(script);
      }
    } else if (existingLd) {
      existingLd.remove();
    }
  }, [title, description, path, includeOrgSchema]);

  return null;
};

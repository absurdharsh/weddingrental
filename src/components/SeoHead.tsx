import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getCarBySlug } from '../data/fleet';
import {
  buildBreadcrumbSchema,
  buildCarSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildServiceSchema,
  buildWebSiteSchema,
  canonicalUrl,
  getCarSeo,
  ROUTE_SEO,
  type RouteSeoMeta,
  SITE_SEO,
} from '../data/seoConfig';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function resolveRouteSeo(pathname: string): {
  meta: RouteSeoMeta;
  schemas: Record<string, unknown>[];
} {
  if (pathname.startsWith('/car/')) {
    const slug = pathname.slice('/car/'.length);
    const car = getCarBySlug(slug);
    if (car) {
      const meta = getCarSeo(car);
      const schemas: Record<string, unknown>[] = [
        buildLocalBusinessSchema(),
        buildCarSchema(car),
        buildServiceSchema({
          name: meta.title,
          description: meta.description,
          path: meta.canonicalPath,
        }),
      ];
      if (meta.breadcrumbs) {
        schemas.push(buildBreadcrumbSchema(meta.breadcrumbs));
      }
      return { meta, schemas };
    }
  }

  const staticMeta = ROUTE_SEO[pathname];
  if (staticMeta) {
    const schemas: Record<string, unknown>[] = [
      buildWebSiteSchema(),
      buildLocalBusinessSchema(),
    ];
    if (staticMeta.breadcrumbs) {
      schemas.push(buildBreadcrumbSchema(staticMeta.breadcrumbs));
    }
    if (pathname === '/faq') {
      schemas.push(buildFaqSchema());
    }
    if (
      pathname === '/convoy' ||
      pathname === '/events' ||
      pathname === '/venues' ||
      pathname === '/wedding-car-rental-jamshedpur' ||
      pathname === '/wedding-car-rental-dhanbad' ||
      pathname === '/wedding-car-rental-bokaro' ||
      pathname === '/wedding-car-rental-deoghar'
    ) {
      schemas.push(
        buildServiceSchema({
          name: staticMeta.title,
          description: staticMeta.description,
          path: pathname,
        }),
      );
    }
    return { meta: staticMeta, schemas };
  }

  return {
    meta: {
      title: 'Page Not Found — Wedding Car Rental Ranchi',
      description:
        'Explore our chauffeur-driven luxury and vintage wedding car fleet in Ranchi.',
      keywords: 'wedding car rental ranchi',
      canonicalPath: pathname,
      noindex: true,
    },
    schemas: [buildLocalBusinessSchema()],
  };
}

export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const { meta, schemas } = resolveRouteSeo(pathname);
    const url = canonicalUrl(meta.canonicalPath);
    const image = meta.image ?? SITE_SEO.defaultImage;

    document.title = meta.title;
    upsertCanonical(url);

    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'keywords', meta.keywords);
    upsertMeta(
      'name',
      'robots',
      meta.noindex
        ? 'noindex, follow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    );

    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:type', meta.ogType ?? 'website');

    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', image);

    document.head
      .querySelectorAll('script[data-wcr-jsonld="true"]')
      .forEach((node) => node.remove());

    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.wcrJsonld = 'true';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [pathname]);

  return null;
};

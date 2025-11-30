# SEO Guide - {{PROJECT_NAME_DISPLAY}}

## Metadata Configuration

### Next.js Metadata API

```typescript
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | {{PROJECT_NAME_DISPLAY}}',
    default: '{{PROJECT_NAME_DISPLAY}}',
  },
  description: '{{PROJECT_DESCRIPTION}}',
  keywords: ['keyword1', 'keyword2'],
  authors: [{ name: '{{AUTHOR}}' }],
  openGraph: {
    title: '{{PROJECT_NAME_DISPLAY}}',
    description: '{{PROJECT_DESCRIPTION}}',
    url: 'https://your-domain.com',
    siteName: '{{PROJECT_NAME_DISPLAY}}',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '{{PROJECT_NAME_DISPLAY}}',
    description: '{{PROJECT_DESCRIPTION}}',
  },
  robots: {
    index: true,
    follow: true,
  },
};
```

### Page-Specific Metadata

```typescript
// app/about/page.tsx
export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about {{PROJECT_NAME_DISPLAY}}',
};
```

---

## Technical SEO

### Sitemap Generation

```typescript
// app/sitemap.ts
export default function sitemap() {
  return [
    {
      url: 'https://your-domain.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://your-domain.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}
```

### Robots.txt

```typescript
// app/robots.ts
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/dashboard/'],
    },
    sitemap: 'https://your-domain.com/sitemap.xml',
  };
}
```

---

## Performance

### Core Web Vitals Targets

| Metric | Target |
|--------|--------|
| LCP (Largest Contentful Paint) | < 2.5s |
| FID (First Input Delay) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |

### Optimization Strategies

1. **Image Optimization**: Use `next/image`
2. **Font Loading**: Use `next/font`
3. **Code Splitting**: Dynamic imports
4. **Server Components**: Reduce JS bundle

---

## Structured Data

```typescript
// JSON-LD for organization
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: '{{PROJECT_NAME_DISPLAY}}',
  url: 'https://your-domain.com',
  logo: 'https://your-domain.com/logo.png',
};

// In layout.tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML=\{{ __html: JSON.stringify(structuredData) }}
/>
```

---

## Checklist

- [ ] Unique title and description per page
- [ ] Open Graph tags configured
- [ ] Sitemap generated
- [ ] robots.txt configured
- [ ] Core Web Vitals passing
- [ ] Mobile-friendly design
- [ ] HTTPS enabled
- [ ] Canonical URLs set

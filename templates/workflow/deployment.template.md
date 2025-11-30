# Deployment Guide - {{PROJECT_NAME_DISPLAY}}

## Deployment Overview

Primary deployment target: **Vercel**

---

## Prerequisites

- Vercel account
- Supabase project
{{#if HAS_STRIPE}}
- Stripe account
{{/if}}
{{#if HAS_CLAUDE}}
- Anthropic API key
{{/if}}
{{#if HAS_OPENAI}}
- OpenAI API key
{{/if}}
- GitHub repository connected to Vercel

---

## Environment Configuration

### Vercel Environment Variables

```bash
# Required
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxx...

{{#if HAS_STRIPE}}
# Stripe
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
{{/if}}

{{#if HAS_CLAUDE}}
# AI - Claude
ANTHROPIC_API_KEY=sk-ant-xxx
{{/if}}

{{#if HAS_OPENAI}}
# AI - OpenAI
OPENAI_API_KEY=sk-xxx
{{/if}}

{{#if HAS_EMAIL}}
# Email
RESEND_API_KEY=re_xxx
{{/if}}

# App
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### Environment Tiers

| Variable | Development | Preview | Production |
|----------|-------------|---------|------------|
| SUPABASE_URL | Dev project | Staging project | Prod project |
| STRIPE_KEY | Test key | Test key | Live key |

---

## Vercel Deployment

### Initial Setup

1. Connect GitHub repository to Vercel
2. Configure environment variables
3. Deploy

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Build Settings

```json
// vercel.json
{
  "buildCommand": "npm run build",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["iad1"]
}
```

### Automatic Deployments

- **Production**: Deploys on push to `main` branch
- **Preview**: Deploys on pull requests
- **Development**: Use `vercel dev` locally

---

## Database Setup

### Supabase Configuration

1. Create Supabase project
2. Run migrations:

```bash
# Using Supabase CLI
supabase db push

# Or apply SQL directly in Supabase Dashboard
```

3. Enable Row Level Security on all tables
4. Configure authentication providers

### Database Migrations

```bash
# Generate migration
supabase migration new migration_name

# Apply migrations
supabase db push

# Reset database (development only)
supabase db reset
```

{{#if HAS_STRIPE}}
---

## Stripe Setup

### Webhook Configuration

1. Go to Stripe Dashboard > Webhooks
2. Add endpoint: `https://your-domain.com/api/webhooks/stripe`
3. Select events:
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
4. Copy webhook secret to environment variables

### Testing Webhooks Locally

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Login
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```
{{/if}}

---

## CI/CD Pipeline

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - run: npm ci
      - run: npm run lint
      - run: npm run test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'

    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: $\{{ secrets.VERCEL_TOKEN }}
          vercel-org-id: $\{{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: $\{{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

---

## Pre-Deployment Checklist

### Code Quality

- [ ] All tests passing
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Build completes successfully

### Security

- [ ] Environment variables set correctly
- [ ] No secrets in codebase
- [ ] RLS policies configured
- [ ] Rate limiting enabled

### Database

- [ ] Migrations applied
- [ ] Indexes created for performance
- [ ] Backups configured

{{#if HAS_STRIPE}}
### Payments

- [ ] Stripe webhooks configured
- [ ] Using production API keys
- [ ] Products/prices created in Stripe
{{/if}}

### Monitoring

- [ ] Error tracking configured (optional)
- [ ] Analytics enabled (optional)
- [ ] Logging set up

---

## Rollback Procedure

### Vercel Rollback

```bash
# List deployments
vercel ls

# Rollback to specific deployment
vercel rollback [deployment-url]
```

Or use Vercel Dashboard:
1. Go to Deployments
2. Click on previous deployment
3. Click "Promote to Production"

### Database Rollback

```bash
# List migrations
supabase migration list

# Create rollback migration
supabase migration new rollback_xxx

# Apply rollback
supabase db push
```

---

## Monitoring

### Vercel Analytics

Enable in `next.config.mjs`:

```javascript
export default {
  // Analytics automatically enabled on Vercel
};
```

### Error Tracking (Sentry)

```typescript
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

### Health Check Endpoint

```typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.VERCEL_GIT_COMMIT_SHA || 'local',
  });
}
```

---

## Performance Optimization

### Build Optimization

```javascript
// next.config.mjs
export default {
  images: {
    remotePatterns: [
      { hostname: '*.supabase.co' },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};
```

### Caching Strategy

- Static pages: CDN cached indefinitely
- Dynamic pages: Revalidate as needed
- API routes: Configure Cache-Control headers

---

## Domain Configuration

1. Add custom domain in Vercel Dashboard
2. Configure DNS records:
   - A record: `76.76.21.21`
   - CNAME: `cname.vercel-dns.com`
3. Enable SSL (automatic)
4. Update `NEXT_PUBLIC_APP_URL` environment variable

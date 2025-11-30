# Security Guide - {{PROJECT_NAME_DISPLAY}}

## Security Overview

This document outlines security measures, threat models, and best practices for {{PROJECT_NAME_DISPLAY}}.

---

## Threat Model

### High-Risk Vectors

| Threat | Impact | Mitigation |
|--------|--------|------------|
| SQL Injection | Data breach | Parameterized queries (Supabase handles this) |
| XSS | Session hijacking | Content Security Policy, input sanitization |
| CSRF | Unauthorized actions | SameSite cookies, CSRF tokens |
| Authentication bypass | Account takeover | Supabase Auth, proper session handling |
{{#if IS_AGENT}}
| Prompt injection | AI misuse | Input validation, output filtering |
{{/if}}
{{#if HAS_STRIPE}}
| Payment fraud | Financial loss | Stripe security, webhook validation |
{{/if}}

### Medium-Risk Vectors

- Rate limiting bypass
- Information disclosure via error messages
- Dependency vulnerabilities
- Insecure direct object references (IDOR)

---

## Authentication Security

### Supabase Auth Configuration

```typescript
// lib/supabase/server.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        },
      },
    }
  );
}
```

### Session Security

- HTTP-only cookies for session storage
- SameSite=Lax to prevent CSRF
- Secure flag in production
- Session expiration after 7 days of inactivity

### Password Requirements

- Minimum 8 characters
- Handled by Supabase Auth (configurable)

---

## Authorization

### Row Level Security (RLS)

```sql
-- Users can only access their own data
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
USING (auth.uid() = id);

{{#if HAS_CONVERSATIONS}}
-- Conversations belong to users
CREATE POLICY "Users can manage own conversations"
ON conversations FOR ALL
USING (auth.uid() = user_id);
{{/if}}
```

### API Authorization

```typescript
// Middleware pattern for protected routes
import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function authMiddleware(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  return user;
}
```

---

## Input Validation

### Schema Validation with Zod

```typescript
import { z } from 'zod';

// Define schemas for all inputs
const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1).max(10000),
  tags: z.array(z.string()).max(10).optional(),
});

// Validate in API routes
export async function POST(request: Request) {
  const body = await request.json();

  const result = createPostSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: result.error.flatten() },
      { status: 400 }
    );
  }

  // Use result.data (validated)
}
```

### Sanitization

```typescript
import DOMPurify from 'isomorphic-dompurify';

// Sanitize user-generated HTML content
const sanitizedContent = DOMPurify.sanitize(userContent, {
  ALLOWED_TAGS: ['p', 'b', 'i', 'em', 'strong', 'a', 'ul', 'ol', 'li'],
  ALLOWED_ATTR: ['href'],
});
```

{{#if IS_AGENT}}
---

## AI Security

### Prompt Injection Prevention

```typescript
// Validate and sanitize AI inputs
function sanitizePrompt(input: string): string {
  // Remove potential injection patterns
  const sanitized = input
    .replace(/```[\s\S]*?```/g, '') // Remove code blocks
    .replace(/<[^>]*>/g, '')        // Remove HTML tags
    .trim();

  // Limit length
  return sanitized.slice(0, 10000);
}

// Separate system and user content
const messages = [
  {
    role: 'system',
    content: SYSTEM_PROMPT, // Never include user input here
  },
  {
    role: 'user',
    content: sanitizePrompt(userInput),
  },
];
```

### Output Filtering

```typescript
// Filter AI responses for sensitive content
function filterAIResponse(response: string): string {
  // Remove potential sensitive data patterns
  return response
    .replace(/\b\d{3}-\d{2}-\d{4}\b/g, '[REDACTED]')  // SSN pattern
    .replace(/\b\d{16}\b/g, '[REDACTED]');            // Credit card pattern
}
```
{{/if}}

{{#if HAS_STRIPE}}
---

## Payment Security

### Webhook Verification

```typescript
import { stripe } from '@/lib/stripe';
import { headers } from 'next/headers';

export async function POST(request: Request) {
  const body = await request.text();
  const signature = headers().get('stripe-signature')!;

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed');
    return new Response('Invalid signature', { status: 400 });
  }

  // Process verified event
}
```

### PCI Compliance

- Never store raw card numbers
- Use Stripe Elements for card input
- Server never sees card details
- Only store Stripe customer/subscription IDs
{{/if}}

---

## Rate Limiting

### Implementation

```typescript
// Simple in-memory rate limiter (use Redis in production)
const rateLimiter = new Map<string, { count: number; resetTime: number }>();

export function rateLimit(
  identifier: string,
  limit: number = 100,
  windowMs: number = 60000
): boolean {
  const now = Date.now();
  const record = rateLimiter.get(identifier);

  if (!record || now > record.resetTime) {
    rateLimiter.set(identifier, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count >= limit) {
    return false;
  }

  record.count++;
  return true;
}

// Usage in API route
const ip = request.headers.get('x-forwarded-for') || 'anonymous';
if (!rateLimit(ip, 100, 60000)) {
  return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
}
```

### Rate Limits by Endpoint

| Endpoint | Limit | Window |
|----------|-------|--------|
| Authentication | 5 | 15 min |
| API (general) | 100 | 1 min |
{{#if IS_AGENT}}
| AI Chat | 20 | 1 min |
{{/if}}
{{#if HAS_STRIPE}}
| Stripe webhooks | No limit | - |
{{/if}}

---

## Environment Security

### Secret Management

```bash
# .env.local (never commit)
SUPABASE_SERVICE_ROLE_KEY=xxx
{{#if HAS_STRIPE}}
STRIPE_SECRET_KEY=sk_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
{{/if}}
{{#if HAS_CLAUDE}}
ANTHROPIC_API_KEY=sk-xxx
{{/if}}
```

### Environment Variable Validation

```typescript
// lib/env.ts
import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
{{#if HAS_STRIPE}}
  STRIPE_SECRET_KEY: z.string().startsWith('sk_'),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith('whsec_'),
{{/if}}
});

export const env = envSchema.parse(process.env);
```

---

## Headers & CSP

### Security Headers (next.config.mjs)

```javascript
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\s{2,}/g, ' ').trim(),
  },
];

export default {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};
```

---

## Audit Logging

{{#if HAS_AUDIT}}
```sql
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  metadata JSONB DEFAULT '{}',
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Log important actions
CREATE OR REPLACE FUNCTION log_audit_event()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO audit_logs (user_id, action, resource_type, resource_id)
  VALUES (auth.uid(), TG_OP, TG_TABLE_NAME, NEW.id::TEXT);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```
{{/if}}

---

## Security Checklist

- [ ] All API routes check authentication
- [ ] RLS policies enabled on all tables
- [ ] Input validation on all endpoints
- [ ] Rate limiting implemented
- [ ] Environment variables validated
- [ ] Security headers configured
- [ ] Dependencies regularly updated
- [ ] Error messages don't leak sensitive info
{{#if IS_AGENT}}
- [ ] AI inputs sanitized
- [ ] AI outputs filtered
{{/if}}
{{#if HAS_STRIPE}}
- [ ] Stripe webhooks verified
- [ ] No card data stored server-side
{{/if}}

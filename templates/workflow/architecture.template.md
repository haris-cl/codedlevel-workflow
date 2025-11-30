# Architecture - {{PROJECT_NAME_DISPLAY}}

## System Overview

{{PROJECT_DESCRIPTION}}

### Architecture Type

**{{PROJECT_TYPE_DISPLAY}}** using Next.js full-stack architecture.

```
┌─────────────────────────────────────────────────────────────┐
│                         Client                               │
│                    (Next.js Frontend)                        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Next.js Server                          │
│              (API Routes / Server Actions)                   │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│   Supabase    │    │   {{#if IS_AGENT}}AI Provider{{else}}External{{/if}}    │    │   {{#if HAS_STRIPE}}Stripe{{else}}Other{{/if}}      │
│  (Database)   │    │   ({{#if HAS_CLAUDE}}Claude{{/if}}{{#if HAS_OPENAI}}{{#if HAS_CLAUDE}}/{{/if}}OpenAI{{/if}})  │    │   Services    │
└───────────────┘    └───────────────┘    └───────────────┘
```

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.x | React framework with App Router |
| React | 18.x | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.x | Utility-first styling |
| shadcn/ui | Latest | Component library |
{{#if HAS_FORMS}}
| react-hook-form | 7.x | Form handling |
| zod | 3.x | Schema validation |
{{/if}}

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js API Routes | 14.x | API endpoints |
| Supabase | Latest | Database, Auth, Storage |
{{#if IS_AGENT}}
{{#if HAS_CLAUDE}}
| @anthropic-ai/sdk | Latest | Claude API integration |
{{/if}}
{{#if HAS_OPENAI}}
| openai | Latest | OpenAI API integration |
{{/if}}
{{/if}}
{{#if HAS_STRIPE}}
| stripe | Latest | Payment processing |
{{/if}}
{{#if HAS_EMAIL}}
| resend | Latest | Transactional emails |
{{/if}}

### Infrastructure

| Service | Purpose |
|---------|---------|
| Vercel | Hosting & deployment |
| Supabase | PostgreSQL database |
{{#if HAS_RAG}}
| Supabase pgvector | Vector embeddings |
{{/if}}
{{#if HAS_STRIPE}}
| Stripe | Payment processing |
{{/if}}

---

## Component Architecture

### Directory Structure

```
app/
├── (auth)/                    # Auth route group (public)
│   ├── login/
│   ├── register/
│   └── forgot-password/
├── (dashboard)/               # Protected route group
│   ├── layout.tsx            # Dashboard layout with sidebar
│   ├── dashboard/            # Main dashboard
{{#if IS_SAAS}}
│   ├── settings/             # User settings
{{#if HAS_STRIPE}}
│   ├── billing/              # Subscription management
{{/if}}
{{#if HAS_ADMIN}}
│   ├── admin/                # Admin panel
{{/if}}
{{/if}}
{{#if IS_AGENT}}
│   ├── chat/                 # AI chat interface
│   │   └── [conversationId]/ # Individual conversation
{{#if HAS_PROMPTS}}
│   ├── prompts/              # Prompt management
{{/if}}
{{#if HAS_RAG}}
│   ├── knowledge/            # Knowledge base
{{/if}}
{{/if}}
├── api/
│   ├── auth/                 # Auth endpoints
│   ├── health/               # Health check
{{#if IS_AGENT}}
│   ├── ai/
│   │   ├── chat/             # Chat completion
{{#if HAS_RAG}}
│   │   └── embeddings/       # Vector embeddings
{{/if}}
{{/if}}
{{#if HAS_STRIPE}}
│   └── webhooks/
│       └── stripe/           # Stripe webhooks
{{/if}}
├── layout.tsx                # Root layout
└── page.tsx                  # Landing page
```

---

## Data Flow

{{#if IS_AGENT}}
### AI Chat Flow

```
User Input → API Route → AI Provider → Stream Response → UI Update
                ↓
         Save to Database
                ↓
         Update Conversation
```

1. User submits message via chat interface
2. Message sent to `/api/ai/chat` endpoint
3. Server constructs prompt with context
{{#if HAS_RAG}}
4. RAG retrieves relevant documents
5. Context added to prompt
{{/if}}
4. Request sent to AI provider ({{AI_PROVIDER}})
5. Response streamed back to client
6. Message saved to Supabase
7. UI updates in real-time
{{/if}}

{{#if IS_SAAS}}
### Authentication Flow

```
Login Form → Supabase Auth → Session Cookie → Protected Route
```

1. User submits credentials
2. Supabase validates and creates session
3. Session stored in HTTP-only cookie
4. Middleware validates session on protected routes
{{/if}}

{{#if HAS_STRIPE}}
### Payment Flow

```
Plan Selection → Stripe Checkout → Webhook → Database Update
```

1. User selects subscription plan
2. Redirected to Stripe Checkout
3. Payment processed by Stripe
4. Webhook notifies our server
5. Subscription status updated in database
{{/if}}

---

## Database Schema

### Core Tables

```sql
-- Users (managed by Supabase Auth)
-- Profiles extend the auth.users table

CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

{{#if HAS_STRIPE}}
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users NOT NULL,
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'inactive',
  plan_id TEXT,
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
{{/if}}

{{#if HAS_CONVERSATIONS}}
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users NOT NULL,
  title TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES conversations ON DELETE CASCADE,
  role TEXT NOT NULL, -- 'user' | 'assistant' | 'system'
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
{{/if}}

{{#if HAS_RAG}}
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  embedding VECTOR(1536), -- OpenAI ada-002 dimensions
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable vector similarity search
CREATE INDEX ON documents USING ivfflat (embedding vector_cosine_ops);
{{/if}}
```

---

## API Design

### Endpoint Patterns

| Method | Pattern | Purpose |
|--------|---------|---------|
| GET | `/api/[resource]` | List resources |
| GET | `/api/[resource]/[id]` | Get single resource |
| POST | `/api/[resource]` | Create resource |
| PATCH | `/api/[resource]/[id]` | Update resource |
| DELETE | `/api/[resource]/[id]` | Delete resource |

### Response Format

```typescript
// Success response
{
  success: true,
  data: T
}

// Error response
{
  success: false,
  error: {
    code: string,
    message: string
  }
}
```

---

## Security Architecture

### Authentication

- Supabase Auth with Row Level Security (RLS)
- HTTP-only session cookies
- CSRF protection via SameSite cookies

### Authorization

- Row Level Security (RLS) policies on all tables
- API route middleware for auth validation
- Role-based access control (RBAC)

### Data Protection

- All data encrypted at rest (Supabase)
- TLS 1.3 for data in transit
- Sensitive data never logged

---

## Scalability Considerations

1. **Database**: Supabase connection pooling via Supavisor
2. **API**: Serverless functions auto-scale on Vercel
3. **Static Assets**: CDN via Vercel Edge Network
4. **Caching**: React Query for client-side caching
{{#if IS_AGENT}}
5. **AI Requests**: Queue-based processing for high load
{{/if}}

---

## Monitoring & Observability

- **Logging**: Structured JSON logs
- **Errors**: Error boundaries + Sentry (optional)
- **Analytics**: Vercel Analytics
- **Database**: Supabase Dashboard

---

## Architecture Decision Records (ADRs)

### ADR-001: Next.js App Router

**Status**: Accepted

**Context**: Need a modern React framework with server-side capabilities.

**Decision**: Use Next.js 14+ with App Router.

**Consequences**: Better SEO, server components, built-in API routes.

### ADR-002: Supabase for Backend

**Status**: Accepted

**Context**: Need database, auth, and storage with minimal setup.

**Decision**: Use Supabase as primary backend service.

**Consequences**: Rapid development, RLS for security, managed infrastructure.

{{#if IS_AGENT}}
### ADR-003: AI Provider Selection

**Status**: Accepted

**Context**: Need reliable AI capabilities for {{PROJECT_TYPE_DISPLAY}}.

**Decision**: Use {{AI_PROVIDER}} as primary AI provider.

**Consequences**: Access to state-of-the-art models, streaming support.
{{/if}}

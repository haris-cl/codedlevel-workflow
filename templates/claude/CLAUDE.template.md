# {{PROJECT_NAME_DISPLAY}}

{{PROJECT_DESCRIPTION}}

## Project Overview

This is a **{{PROJECT_TYPE_DISPLAY}}** built with Next.js 14+ App Router.

### Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS + shadcn/ui
{{#if HAS_AUTH}}
- **Authentication**: Supabase Auth
{{/if}}
{{#if IS_AGENT}}
- **AI**: {{AI_PROVIDER_LIST}}
{{/if}}
{{#if HAS_STRIPE}}
- **Payments**: Stripe
{{/if}}
{{#if HAS_EMAIL}}
- **Email**: Resend
{{/if}}

{{#if IS_SAAS}}
### SaaS Features

{{#if HAS_AUTH}}
- User authentication (email/password, OAuth)
{{/if}}
{{#if HAS_DATABASE}}
- PostgreSQL database with Row Level Security
{{/if}}
{{#if HAS_STRIPE}}
- Subscription billing via Stripe
{{/if}}
{{#if HAS_TEAMS}}
- Team/organization management
{{/if}}
{{/if}}

{{#if IS_AGENT}}
### AI Agent Features

{{#if HAS_CLAUDE}}
- Claude API integration
{{/if}}
{{#if HAS_OPENAI}}
- OpenAI API integration
{{/if}}
{{#if HAS_CONVERSATIONS}}
- Conversation history and persistence
{{/if}}
{{#if HAS_STREAMING}}
- Real-time streaming responses
{{/if}}
{{#if HAS_RAG}}
- RAG/vector search with pgvector
{{/if}}
{{#if HAS_PROMPTS}}
- Prompt template management
{{/if}}
{{/if}}

---

## Project Structure

```
{{PROJECT_NAME}}/
├── app/                        # Next.js App Router
│   ├── (auth)/                # Auth routes (login, register)
│   ├── (dashboard)/           # Protected dashboard routes
│   └── api/                   # API routes
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── common/                # Shared components
│   └── features/              # Feature-specific components
├── lib/
│   ├── supabase/              # Supabase clients
│   └── utils.ts               # Utility functions
├── types/                     # TypeScript types
├── hooks/                     # React hooks
├── workflow/                  # Project documentation
└── .claude/                   # Claude Code configuration
```

---

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
npm run test         # Run tests
npm run test:e2e     # Run E2E tests
```

---

## Coding Standards

### TypeScript

- **Strict mode enabled** - No `any` types
- Use explicit types for function parameters and return values
- Prefer `interface` for objects, `type` for unions

### Components

- **Server Components by default** - Use Client Components only when needed
- Functional components with proper TypeScript props
- Use `cn()` utility for conditional class names

### API Routes

- Use Next.js Route Handlers (`route.ts`)
- Validate inputs with Zod
- Return consistent response format:

```typescript
// Success
return NextResponse.json({ success: true, data });

// Error
return NextResponse.json(
  { success: false, error: { code: 'ERROR_CODE', message: 'Description' } },
  { status: 400 }
);
```

### Database

- Use Supabase client from `@/lib/supabase/server` for server-side
- Use Supabase client from `@/lib/supabase/client` for client-side
- All tables have Row Level Security (RLS) policies

---

## File Boundaries

### Safe to Edit

- `/app/` - All pages and API routes
- `/components/` - All React components
- `/lib/` - Utility functions
- `/types/` - Type definitions
- `/hooks/` - Custom React hooks

### Generated / External (Modify with Care)

- `/components/ui/` - shadcn/ui components (regenerate via CLI)
- `node_modules/` - Dependencies
- `.next/` - Build output

### Do Not Edit

- `/.claude/` settings files (use CLI to modify)
- Lock files (`package-lock.json`)

---

## Common Patterns

### Authentication Check

```typescript
// Server Component
const supabase = await createClient();
const { data: { user } } = await supabase.auth.getUser();
if (!user) redirect('/login');
```

### Data Fetching

```typescript
// Server Component
const supabase = await createClient();
const { data, error } = await supabase
  .from('table')
  .select('*')
  .eq('user_id', user.id);
```

### Form Handling

```typescript
// Client Component with react-hook-form + zod
const form = useForm<FormData>({
  resolver: zodResolver(schema),
});
```

{{#if IS_AGENT}}
### AI Chat

```typescript
// Streaming response
const stream = await anthropic.messages.stream({
  model: 'claude-sonnet-4-20250514',
  max_tokens: 4096,
  messages,
});
```
{{/if}}

---

## Workflow Commands

Use these slash commands for guided assistance:

| Command | Purpose |
|---------|---------|
| `/requirements` | Review/update project requirements |
| `/architecture` | Discuss architectural decisions |
| `/implement` | Get implementation guidance |
| `/test` | Generate or review tests |
| `/deploy` | Deployment checklist |
| `/review` | Code review assistance |
| `/refactor` | Refactoring guidance |
| `/debug` | Debug issues |

---

## Important Files

| File | Purpose |
|------|---------|
| `workflow/requirements.md` | Feature specifications |
| `workflow/architecture.md` | System design |
| `workflow/implementation.md` | Development guide |
| `lib/supabase/server.ts` | Server Supabase client |
| `lib/supabase/client.ts` | Browser Supabase client |
| `middleware.ts` | Auth middleware |
{{#if IS_AGENT}}
| `lib/ai-client.ts` | AI provider configuration |
{{/if}}
{{#if HAS_STRIPE}}
| `lib/stripe.ts` | Stripe configuration |
{{/if}}

---

## Environment Variables

Required environment variables are documented in `.env.example`.

Never commit actual values to the repository.

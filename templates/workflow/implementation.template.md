# Implementation Guide - {{PROJECT_NAME_DISPLAY}}

## Development Environment

### Prerequisites

- Node.js 20+ (LTS recommended)
- npm or pnpm
- Git
- VS Code (recommended) with extensions:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript

### Initial Setup

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

---

## Coding Standards

### TypeScript Guidelines

```typescript
// Use explicit types, avoid 'any'
function processUser(user: User): ProcessedUser {
  // ...
}

// Use interfaces for objects
interface User {
  id: string;
  email: string;
  name: string;
}

// Use type for unions/aliases
type Status = 'active' | 'inactive' | 'pending';

// Use const assertions for constants
const ROLES = ['admin', 'user', 'guest'] as const;
type Role = typeof ROLES[number];
```

### Component Patterns

```tsx
// Functional components with TypeScript
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  onClick,
  disabled = false,
}: ButtonProps) {
  return (
    <button
      className={cn(
        'px-4 py-2 rounded-md',
        variant === 'primary' && 'bg-primary text-white',
        variant === 'secondary' && 'bg-secondary'
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
```

### API Route Patterns

```typescript
// app/api/[resource]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('table')
      .select('*');

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: { message: 'Internal server error' } },
      { status: 500 }
    );
  }
}
```

---

## File Organization

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `UserProfile.tsx` |
| Hooks | camelCase with 'use' | `useAuth.ts` |
| Utilities | camelCase | `formatDate.ts` |
| Types | PascalCase | `User.ts` |
| API Routes | kebab-case | `route.ts` in folder |
| CSS/Styles | kebab-case | `button-styles.css` |

### Import Order

```typescript
// 1. React/Next imports
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// 2. Third-party imports
import { z } from 'zod';

// 3. Internal imports (absolute)
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';

// 4. Types
import type { User } from '@/types';

// 5. Relative imports
import { LocalComponent } from './LocalComponent';
```

---

## Common Patterns

### Authentication Check

```typescript
// In Server Component
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return <div>Protected content</div>;
}
```

### Form Handling

```typescript
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type FormData = z.infer<typeof schema>;

export function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    // Handle submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}

      <input type="password" {...register('password')} />
      {errors.password && <span>{errors.password.message}</span>}

      <button type="submit">Login</button>
    </form>
  );
}
```

{{#if IS_AGENT}}
### AI Chat Implementation

```typescript
// app/api/ai/chat/route.ts
import { anthropic } from '@/lib/ai-client';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { messages, conversationId } = await request.json();

{{#if HAS_STREAMING}}
  // Streaming response
  const stream = await anthropic.messages.stream({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    messages,
  });

  return new Response(stream.toReadableStream(), {
    headers: { 'Content-Type': 'text/event-stream' },
  });
{{else}}
  // Non-streaming response
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    messages,
  });

  return Response.json({ content: response.content });
{{/if}}
}
```
{{/if}}

{{#if HAS_STRIPE}}
### Stripe Integration

```typescript
// app/api/webhooks/stripe/route.ts
import { stripe } from '@/lib/stripe';
import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';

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
    return new Response('Webhook error', { status: 400 });
  }

  const supabase = await createClient();

  switch (event.type) {
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
      const subscription = event.data.object;
      await supabase
        .from('subscriptions')
        .upsert({
          stripe_subscription_id: subscription.id,
          status: subscription.status,
          // ... other fields
        });
      break;
  }

  return new Response('OK');
}
```
{{/if}}

---

## Database Operations

### Supabase Client Usage

```typescript
// Server-side (API routes, Server Components)
import { createClient } from '@/lib/supabase/server';

const supabase = await createClient();
const { data, error } = await supabase.from('table').select('*');

// Client-side (Client Components)
import { createClient } from '@/lib/supabase/client';

const supabase = createClient();
const { data, error } = await supabase.from('table').select('*');
```

### Common Queries

```typescript
// Select with filters
const { data } = await supabase
  .from('posts')
  .select('*, author:profiles(*)')
  .eq('status', 'published')
  .order('created_at', { ascending: false })
  .limit(10);

// Insert
const { data, error } = await supabase
  .from('posts')
  .insert({ title, content, user_id: user.id })
  .select()
  .single();

// Update
const { data, error } = await supabase
  .from('posts')
  .update({ title, content })
  .eq('id', postId)
  .select()
  .single();

// Delete
const { error } = await supabase
  .from('posts')
  .delete()
  .eq('id', postId);
```

---

## Error Handling

### API Error Pattern

```typescript
class APIError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code: string = 'INTERNAL_ERROR'
  ) {
    super(message);
    this.name = 'APIError';
  }
}

// Usage in API route
try {
  // ... operation
} catch (error) {
  if (error instanceof APIError) {
    return NextResponse.json(
      { success: false, error: { code: error.code, message: error.message } },
      { status: error.statusCode }
    );
  }

  console.error('Unexpected error:', error);
  return NextResponse.json(
    { success: false, error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } },
    { status: 500 }
  );
}
```

### Client Error Handling

```typescript
// With React Query
const { data, error, isLoading } = useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts,
});

if (error) {
  return <ErrorMessage error={error} />;
}
```

---

## Performance Best Practices

1. **Use Server Components** by default, Client Components only when needed
2. **Implement loading states** with `loading.tsx` files
3. **Use `Suspense`** for granular loading boundaries
4. **Optimize images** with `next/image`
5. **Minimize client-side JavaScript**
6. **Use React Query** for caching and background refetching
7. **Implement pagination** for large lists

---

## Git Workflow

### Branch Naming

- `feature/description` - New features
- `fix/description` - Bug fixes
- `refactor/description` - Code refactoring
- `docs/description` - Documentation

### Commit Messages

Follow Conventional Commits:

```
feat: add user authentication
fix: resolve login redirect issue
docs: update API documentation
refactor: simplify auth middleware
test: add unit tests for utils
```

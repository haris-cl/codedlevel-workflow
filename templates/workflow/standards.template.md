# Coding Standards - {{PROJECT_NAME_DISPLAY}}

## Language & Framework

- **TypeScript**: Strict mode, no `any` types
- **React**: Functional components, hooks
- **Next.js**: App Router patterns

---

## Code Style

### TypeScript

```typescript
// DO: Explicit types
function getUser(id: string): Promise<User | null> {
  // ...
}

// DON'T: any types
function getUser(id: any): any {
  // ...
}

// DO: Interface for objects
interface User {
  id: string;
  email: string;
  name: string;
}

// DO: Type for unions
type Status = 'active' | 'inactive' | 'pending';
```

### React Components

```tsx
// DO: Props interface, destructuring
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({ children, onClick, disabled }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

// DON'T: Inline styles, missing types
export function Button(props) {
  return <button style=\{{color: 'red'}} {...props} />;
}
```

### File Organization

```
// DO: One component per file
// components/ui/button.tsx
export function Button() {}

// DON'T: Multiple unrelated components
// components/ui/stuff.tsx
export function Button() {}
export function Input() {}
export function Card() {}
```

---

## Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `UserProfile.tsx` |
| Hooks | camelCase + use | `useAuth.ts` |
| Utilities | camelCase | `formatDate.ts` |
| Constants | SCREAMING_SNAKE | `MAX_RETRIES` |
| Types/Interfaces | PascalCase | `User`, `ApiResponse` |
| CSS classes | kebab-case | `user-profile` |
| Files (non-components) | kebab-case | `api-client.ts` |

---

## Import Order

```typescript
// 1. React/Next
import { useState } from 'react';
import { useRouter } from 'next/navigation';

// 2. Third-party
import { z } from 'zod';
import clsx from 'clsx';

// 3. Internal (absolute imports)
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';

// 4. Types
import type { User } from '@/types';

// 5. Relative imports
import { LocalComponent } from './local';

// 6. Styles (if any)
import './styles.css';
```

---

## Git Conventions

### Branch Names

```
feature/add-user-auth
fix/login-redirect
refactor/auth-middleware
docs/api-documentation
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add user authentication
fix: resolve login redirect issue
docs: update README
refactor: simplify auth logic
test: add auth unit tests
chore: update dependencies
```

### Pull Requests

- Clear title describing the change
- Description with context
- Link to related issues
- Screenshots for UI changes

---

## Error Handling

```typescript
// DO: Specific error handling
try {
  const data = await fetchUser(id);
} catch (error) {
  if (error instanceof NotFoundError) {
    return null;
  }
  if (error instanceof AuthError) {
    redirect('/login');
  }
  throw error; // Re-throw unexpected errors
}

// DON'T: Silent failures
try {
  const data = await fetchUser(id);
} catch (e) {
  // Silent failure - bad!
}
```

---

## API Routes

```typescript
// Standard response format
// Success
return NextResponse.json({ success: true, data });

// Error
return NextResponse.json(
  { success: false, error: { code: 'NOT_FOUND', message: 'User not found' } },
  { status: 404 }
);
```

---

## Comments

```typescript
// DO: Explain WHY, not WHAT
// Cache user data for 5 minutes to reduce database load during peak hours
const CACHE_TTL = 5 * 60 * 1000;

// DON'T: Obvious comments
// Increment counter by 1
counter++;
```

---

## Performance

- Use Server Components by default
- Client Components only when needed (interactivity, hooks)
- Lazy load heavy components
- Optimize images with `next/image`
- Use React Query for caching

---

## Testing

- Write tests for critical paths
- Use meaningful test descriptions
- Test behavior, not implementation
- Minimum 80% coverage for utilities

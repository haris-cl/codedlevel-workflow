# AI Guidelines - {{PROJECT_NAME_DISPLAY}}

## Purpose

Guidelines for AI-assisted development on this project, ensuring consistent, high-quality output.

---

## Working with Claude Code

### Project Understanding

Before making changes:
1. Read `CLAUDE.md` for project context
2. Review relevant workflow documents
3. Understand existing patterns in the codebase

### Using Slash Commands

| Command | When to Use |
|---------|-------------|
| `/requirements` | Reviewing or updating requirements |
| `/architecture` | Discussing design decisions |
| `/implement` | Building new features |
| `/test` | Writing or reviewing tests |
| `/deploy` | Preparing for deployment |
| `/review` | Code review assistance |
| `/debug` | Investigating issues |

---

## Code Generation Guidelines

### Do

- Follow existing code patterns
- Use TypeScript with explicit types
- Handle errors properly
- Write testable code
- Consider edge cases

### Don't

- Use `any` type
- Leave console.logs
- Skip error handling
- Ignore existing conventions
- Over-engineer solutions

---

## Communication Style

### When Explaining

- Be concise and direct
- Use code examples
- Reference specific files
- Explain the "why"

### When Asking

- Be specific about requirements
- Provide context
- Include error messages
- Share relevant code

---

## Quality Standards

### Code Quality

```typescript
// GOOD: Explicit types, error handling
async function getUser(id: string): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Failed to get user:', error);
    return null;
  }
}

// BAD: No types, no error handling
async function getUser(id) {
  const { data } = await supabase.from('users').select('*').eq('id', id);
  return data;
}
```

### Documentation

- Add JSDoc for public functions
- Keep comments meaningful
- Update docs with code changes

---

## AI-Human Collaboration

### AI Responsibilities

- Generate consistent, quality code
- Follow project conventions
- Suggest improvements
- Explain decisions

### Human Responsibilities

- Review AI-generated code
- Provide clear requirements
- Make final decisions
- Validate security

---

## Feedback Loop

### Improving AI Assistance

1. **Correct mistakes immediately** - Helps learn patterns
2. **Explain preferences** - "I prefer X because..."
3. **Provide examples** - Show desired patterns
4. **Update guidelines** - Keep this document current

---

## Security Considerations

### When Generating Code

- Never hardcode secrets
- Validate all inputs
- Use parameterized queries
- Follow auth patterns

### When Reviewing

- Check for vulnerabilities
- Verify authorization
- Look for data exposure
- Test edge cases

---

## Project-Specific Rules

### File Locations

| Type | Location |
|------|----------|
| API routes | `app/api/` |
| UI components | `components/ui/` |
| Feature components | `components/features/` |
| Utilities | `lib/` |
| Types | `types/` |

### Naming Conventions

- Components: `PascalCase.tsx`
- Utilities: `kebab-case.ts`
- Types: `PascalCase`
- Variables: `camelCase`

### Import Order

1. React/Next.js
2. Third-party
3. Internal (`@/`)
4. Types
5. Relative

---

## Continuous Improvement

This document should evolve with the project:

- [ ] Review monthly
- [ ] Update after learning
- [ ] Add new patterns
- [ ] Remove outdated guidance

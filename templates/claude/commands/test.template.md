---
description: Generate or review tests for code
---

# Testing Assistance

Help with testing for {{PROJECT_NAME_DISPLAY}}.

## Instructions

1. Review testing guidelines at `workflow/testing.md`
2. For new code: Generate comprehensive tests
3. For existing tests: Review and suggest improvements
4. Follow testing patterns established in the project

## Context Files

Review these files for context:
- `workflow/testing.md` - Testing guide
- Existing tests in `__tests__/` or `*.test.ts` files

## Testing Stack

- **Unit/Integration**: Vitest
- **Component**: React Testing Library
- **E2E**: Playwright
- **Mocking**: MSW

## Test Types

### Unit Tests
```typescript
describe('functionName', () => {
  it('should do something', () => {
    expect(functionName(input)).toBe(expected);
  });
});
```

### Component Tests
```typescript
describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<Component />);
    expect(screen.getByText('text')).toBeInTheDocument();
  });
});
```

### API Tests
```typescript
describe('GET /api/endpoint', () => {
  it('returns data', async () => {
    const response = await GET();
    expect(response.status).toBe(200);
  });
});
```

## Coverage Goals

- Statements: 80%
- Branches: 75%
- Functions: 80%
- Lines: 80%

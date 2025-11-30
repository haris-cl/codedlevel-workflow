---
description: Refactor code for better quality
---

# Refactoring Assistance

Help refactor code in {{PROJECT_NAME_DISPLAY}}.

## Instructions

1. Analyze the current implementation
2. Identify improvement opportunities
3. Propose refactoring plan
4. Implement changes incrementally
5. Ensure tests still pass

## Context Files

Review these files for context:
- `workflow/standards.md` - Coding standards
- `workflow/implementation.md` - Development patterns

## Refactoring Goals

### Code Quality
- Improve readability
- Reduce complexity
- Enhance type safety
- Remove duplication

### Performance
- Optimize re-renders
- Reduce bundle size
- Improve query efficiency
- Add caching where needed

### Maintainability
- Better abstractions
- Clearer naming
- Proper separation of concerns
- Easier testing

## Refactoring Process

1. **Identify**: What needs improvement
2. **Plan**: How to refactor safely
3. **Test**: Ensure existing tests pass
4. **Refactor**: Make changes incrementally
5. **Verify**: Run tests after each change
6. **Document**: Update docs if needed

## Common Refactoring Patterns

### Extract Component
```typescript
// Before: Large component with many responsibilities
// After: Smaller, focused components
```

### Extract Hook
```typescript
// Before: Logic duplicated in components
// After: Shared custom hook
```

### Simplify Conditionals
```typescript
// Before: Complex nested conditionals
// After: Early returns, guard clauses
```

### Type Improvements
```typescript
// Before: Loose types, any
// After: Strict types, discriminated unions
```

## Safety Guidelines

- [ ] Create branch before refactoring
- [ ] Run tests frequently
- [ ] Make small, incremental changes
- [ ] Don't change behavior (unless intended)
- [ ] Get review for large refactors

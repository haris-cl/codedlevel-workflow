---
description: Get implementation guidance for features
---

# Implementation Guidance

Help implement features for {{PROJECT_NAME_DISPLAY}}.

## Instructions

1. Understand the feature requirements
2. Review existing patterns in the codebase
3. Follow coding standards from `workflow/standards.md`
4. Implement incrementally with proper types and error handling

## Context Files

Review these files for context:
- `workflow/implementation.md` - Development guide
- `workflow/standards.md` - Coding standards
- `CLAUDE.md` - Project overview

## Implementation Process

1. **Analyze**: Understand requirements and scope
2. **Plan**: Identify files to create/modify
3. **Implement**: Write code following patterns
4. **Test**: Ensure functionality works
5. **Document**: Update docs if needed

## Code Standards

Remember to:
- Use TypeScript with explicit types (no `any`)
- Handle errors properly
- Use Supabase clients correctly (server vs client)
- Follow existing patterns in the codebase
- Add loading and error states for UI

## File Locations

| Type | Location |
|------|----------|
| Pages | `app/(route)/page.tsx` |
| API Routes | `app/api/[endpoint]/route.ts` |
| Components | `components/features/[feature]/` |
| Utilities | `lib/` |
| Types | `types/` |

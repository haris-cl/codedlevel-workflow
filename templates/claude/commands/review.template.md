---
description: Code review assistance
---

# Code Review

Help review code for {{PROJECT_NAME_DISPLAY}}.

## Instructions

1. Analyze the code provided or specified
2. Check against project standards
3. Identify issues and improvements
4. Provide constructive feedback

## Context Files

Review these files for context:
- `workflow/standards.md` - Coding standards
- `workflow/security.md` - Security guidelines

## Review Focus Areas

### 1. Correctness
- Does the code work as intended?
- Are edge cases handled?
- Is error handling proper?

### 2. Security
- Input validation present?
- SQL injection prevented?
- Auth/authorization correct?
- Sensitive data protected?

### 3. Performance
- Unnecessary re-renders?
- N+1 query issues?
- Large bundle imports?
- Missing caching?

### 4. Maintainability
- Code readable and clear?
- Proper naming conventions?
- Appropriate abstractions?
- Documentation needed?

### 5. Standards Compliance
- TypeScript used correctly?
- Following project patterns?
- Consistent formatting?
- Import order correct?

## Feedback Format

For each issue found:

```
**[SEVERITY]** Brief description

Location: `file.ts:line`

Problem: What's wrong

Suggestion: How to fix it

Example:
\`\`\`typescript
// Better approach
\`\`\`
```

Severity levels:
- **[CRITICAL]** - Must fix before merge
- **[MAJOR]** - Should fix before merge
- **[MINOR]** - Nice to fix
- **[SUGGESTION]** - Consider for future

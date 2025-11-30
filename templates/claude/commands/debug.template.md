---
description: Debug issues with full context
---

# Debug Assistance

Help debug issues in {{PROJECT_NAME_DISPLAY}}.

## Instructions

1. Gather context about the error/issue
2. Check relevant log files and error messages
3. Trace through the code path
4. Identify root cause
5. Propose fix with explanation

## Debug Process

### 1. Reproduce
- Can you consistently reproduce the issue?
- What are the exact steps?
- What environment (dev/prod)?

### 2. Gather Information
- Error message and stack trace
- Relevant log output
- Network requests/responses
- Browser console errors

### 3. Isolate
- What changed recently?
- Does it affect all users or specific cases?
- Is it environment-specific?

### 4. Investigate
- Check the code path
- Review database queries
- Verify API responses
- Check auth/permissions

### 5. Fix
- Identify root cause
- Implement fix
- Add regression test
- Verify fix works

## Common Issues

### Authentication Errors
- Check Supabase session
- Verify middleware configuration
- Check RLS policies

### Database Errors
- Check query syntax
- Verify table/column names
- Check RLS permissions
- Look for constraint violations

### API Errors
- Check request/response format
- Verify environment variables
- Check rate limits
- Review error handling

{{#if IS_AGENT}}
### AI/LLM Errors
- Check API key configuration
- Verify request format
- Check token limits
- Review rate limits
{{/if}}

### Build Errors
- Check TypeScript errors
- Verify imports
- Check dependencies

## Debugging Tools

```bash
# Check logs in development
npm run dev

# Check build errors
npm run build

# Run specific tests
npm run test -- --grep "test name"
```

## Information to Provide

When reporting issues, include:
1. Error message (full text)
2. Stack trace (if available)
3. Steps to reproduce
4. Expected vs actual behavior
5. Environment details

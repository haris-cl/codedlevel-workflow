---
description: Deployment checklist and guidance
---

# Deployment Assistance

Prepare {{PROJECT_NAME_DISPLAY}} for deployment.

## Instructions

1. Review deployment guide at `workflow/deployment.md`
2. Run through pre-deployment checklist
3. Verify environment configuration
4. Check for common deployment issues

## Context Files

Review these files for context:
- `workflow/deployment.md` - Deployment guide
- `workflow/security.md` - Security checklist
- `workflow/checklist.md` - Verification checklists

## Pre-Deployment Checklist

### Code Quality
- [ ] All tests passing (`npm run test`)
- [ ] Build completes (`npm run build`)
- [ ] No TypeScript errors
- [ ] No ESLint warnings

### Security
- [ ] Environment variables configured
- [ ] No secrets in codebase
- [ ] RLS policies verified
- [ ] Rate limiting enabled

### Database
- [ ] Migrations applied
- [ ] Indexes created
- [ ] Backups configured

### Configuration
- [ ] Vercel environment variables set
- [ ] Domain configured (if applicable)
- [ ] Third-party services ready

## Deployment Commands

```bash
# Build and check for errors
npm run build

# Deploy to Vercel (if CLI installed)
vercel --prod
```

## Rollback Procedure

If issues occur after deployment:
1. Go to Vercel Dashboard > Deployments
2. Find the previous working deployment
3. Click "Promote to Production"

# Development Checklists - {{PROJECT_NAME_DISPLAY}}

## Pre-Development Checklist

### Before Starting a Feature

- [ ] Requirements clearly defined
- [ ] Acceptance criteria documented
- [ ] Technical approach approved
- [ ] Branch created from latest `main`
- [ ] Local environment up to date

---

## Code Review Checklist

### For the Author

- [ ] Code follows project standards
- [ ] Tests written and passing
- [ ] No console.logs or debug code
- [ ] TypeScript errors resolved
- [ ] Self-reviewed the diff

### For the Reviewer

- [ ] Logic is correct
- [ ] Edge cases handled
- [ ] Security considerations addressed
- [ ] Performance acceptable
- [ ] Tests cover the changes

---

## Pre-Merge Checklist

- [ ] All CI checks passing
- [ ] Code review approved
- [ ] No merge conflicts
- [ ] Branch up to date with main
- [ ] Documentation updated (if needed)

---

## Pre-Deployment Checklist

### Code Quality

- [ ] All tests passing
- [ ] No TypeScript errors
- [ ] ESLint warnings addressed
- [ ] Build completes successfully

### Configuration

- [ ] Environment variables set
- [ ] Feature flags configured
- [ ] Third-party services ready

### Database

- [ ] Migrations applied
- [ ] RLS policies verified
- [ ] Backup confirmed

{{#if HAS_STRIPE}}
### Payments (Stripe)

- [ ] Webhook endpoint configured
- [ ] Products/prices set up
- [ ] Using correct API keys
{{/if}}

---

## Post-Deployment Checklist

- [ ] Smoke tests passing
- [ ] Monitoring dashboards normal
- [ ] No error spikes
- [ ] Performance metrics acceptable
- [ ] Stakeholders notified

---

## Security Checklist

### Authentication

- [ ] Auth flows working correctly
- [ ] Session handling secure
- [ ] Password policies enforced

### Data Protection

- [ ] Sensitive data encrypted
- [ ] RLS policies active
- [ ] API authorization working

### Input Validation

- [ ] All inputs validated
- [ ] SQL injection prevented
- [ ] XSS prevented

---

## Accessibility Checklist

- [ ] Keyboard navigation works
- [ ] Screen reader friendly
- [ ] Color contrast sufficient
- [ ] Focus indicators visible
- [ ] Forms properly labeled

---

## Performance Checklist

- [ ] Page load under 3 seconds
- [ ] No layout shifts
- [ ] Images optimized
- [ ] Bundle size reasonable
- [ ] API responses fast

---

## New Feature Checklist

### Planning

- [ ] User story defined
- [ ] Technical design reviewed
- [ ] Dependencies identified
- [ ] Estimate provided

### Implementation

- [ ] Feature implemented
- [ ] Unit tests written
- [ ] Integration tests written
- [ ] Documentation added

### Release

- [ ] Feature flag ready
- [ ] Rollback plan defined
- [ ] Monitoring in place

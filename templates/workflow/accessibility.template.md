# Accessibility Guide - {{PROJECT_NAME_DISPLAY}}

## Compliance Target

**WCAG 2.1 Level AA**

---

## Core Principles (POUR)

1. **Perceivable**: Content available to all senses
2. **Operable**: Interface works with various inputs
3. **Understandable**: Content and UI are clear
4. **Robust**: Works across assistive technologies

---

## Implementation Guidelines

### Semantic HTML

```tsx
// DO: Semantic elements
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/dashboard">Dashboard</a></li>
  </ul>
</nav>

<main>
  <article>
    <h1>Page Title</h1>
    <section aria-labelledby="section-heading">
      <h2 id="section-heading">Section</h2>
    </section>
  </article>
</main>

// DON'T: Div soup
<div class="nav">
  <div class="link">Dashboard</div>
</div>
```

### Focus Management

```tsx
// Visible focus indicators
<button className="focus:ring-2 focus:ring-blue-500 focus:outline-none">
  Click me
</button>

// Skip links
<a href="#main-content" className="sr-only focus:not-sr-only">
  Skip to main content
</a>
```

### Form Accessibility

```tsx
<form>
  <div>
    <label htmlFor="email">Email address</label>
    <input
      id="email"
      type="email"
      aria-describedby="email-hint email-error"
      aria-invalid={hasError}
    />
    <p id="email-hint">We'll never share your email</p>
    {hasError && (
      <p id="email-error" role="alert">
        Please enter a valid email
      </p>
    )}
  </div>
</form>
```

### Images

```tsx
// Informative images
<img src="/chart.png" alt="Sales increased 25% in Q4 2024" />

// Decorative images
<img src="/decorative.png" alt="" role="presentation" />
```

### Color Contrast

- **Normal text**: 4.5:1 minimum
- **Large text**: 3:1 minimum
- **UI components**: 3:1 minimum

### Motion

```css
/* Respect user preferences */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Testing

### Automated Tools

- axe DevTools
- Lighthouse accessibility audit
- WAVE

### Manual Testing

- [ ] Keyboard navigation (Tab, Enter, Escape, Arrow keys)
- [ ] Screen reader testing (VoiceOver, NVDA)
- [ ] Zoom to 200%
- [ ] Color contrast check
- [ ] Focus visible at all times

---

## Screen Reader Announcements

```tsx
// Live regions for dynamic content
<div aria-live="polite" aria-atomic="true">
  {message && <p>{message}</p>}
</div>

// Loading states
<button disabled={loading}>
  {loading ? (
    <>
      <span className="sr-only">Loading...</span>
      <Spinner aria-hidden="true" />
    </>
  ) : (
    'Submit'
  )}
</button>
```

---

## Checklist

### Structure
- [ ] Proper heading hierarchy (h1 → h2 → h3)
- [ ] Landmarks (header, nav, main, footer)
- [ ] Skip links

### Forms
- [ ] All inputs have labels
- [ ] Error messages are clear
- [ ] Required fields indicated

### Interaction
- [ ] All functions keyboard accessible
- [ ] Focus indicators visible
- [ ] No keyboard traps

### Content
- [ ] Images have alt text
- [ ] Links have descriptive text
- [ ] Color not sole indicator

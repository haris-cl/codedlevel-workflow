# Documentation Prompts - {{PROJECT_NAME_DISPLAY}}

## Purpose

This document provides prompts and templates for generating consistent documentation across the project.

---

## README Template

```markdown
# [Feature/Component Name]

Brief description of what this feature/component does.

## Overview

More detailed explanation of the feature's purpose and functionality.

## Usage

\`\`\`typescript
// Example code showing how to use the feature
import { Feature } from './feature';

const result = Feature.doSomething();
\`\`\`

## Props / Parameters

| Name | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| prop1 | string | Yes | - | Description |
| prop2 | number | No | 0 | Description |

## Examples

### Basic Usage

\`\`\`typescript
// Basic example
\`\`\`

### Advanced Usage

\`\`\`typescript
// Advanced example
\`\`\`

## Notes

- Important consideration 1
- Important consideration 2
```

---

## API Documentation Template

```markdown
# [Endpoint Name]

## Endpoint

\`[METHOD] /api/[path]\`

## Description

What this endpoint does.

## Authentication

Required | Optional | None

## Request

### Headers

| Header | Required | Description |
|--------|----------|-------------|
| Authorization | Yes | Bearer token |

### Body

\`\`\`json
{
  "field1": "string",
  "field2": 123
}
\`\`\`

## Response

### Success (200)

\`\`\`json
{
  "success": true,
  "data": {}
}
\`\`\`

### Error (400/401/500)

\`\`\`json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description"
  }
}
\`\`\`

## Example

\`\`\`bash
curl -X POST https://api.example.com/endpoint \
  -H "Authorization: Bearer token" \
  -H "Content-Type: application/json" \
  -d '{"field1": "value"}'
\`\`\`
```

---

## Component Documentation Template

```markdown
# [ComponentName]

## Description

What this component does and when to use it.

## Import

\`\`\`tsx
import { ComponentName } from '@/components/ui/component-name';
\`\`\`

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | - | Content |
| variant | 'primary' \| 'secondary' | 'primary' | Visual style |

## Examples

### Default

\`\`\`tsx
<ComponentName>Content</ComponentName>
\`\`\`

### With Props

\`\`\`tsx
<ComponentName variant="secondary" onClick={() => {}}>
  Content
</ComponentName>
\`\`\`

## Accessibility

- Keyboard support: [describe]
- Screen reader: [describe]
- ARIA attributes: [list]

## Related Components

- [RelatedComponent1]
- [RelatedComponent2]
```

---

## AI-Assisted Documentation Prompt

When asking AI to generate documentation, use this prompt:

```
Generate documentation for [feature/component/function] following these guidelines:

1. Start with a clear, one-line description
2. Explain the purpose and use cases
3. Show code examples (TypeScript)
4. Document all parameters/props with types
5. Include error handling information
6. Note any important considerations
7. Keep it concise but complete

Context:
- Project: {{PROJECT_NAME_DISPLAY}}
- Tech stack: Next.js, TypeScript, Supabase
- Audience: Developers familiar with React
```

---

## Changelog Entry Template

```markdown
## [Version] - YYYY-MM-DD

### Added
- New feature description (#PR)

### Changed
- Changed behavior description (#PR)

### Fixed
- Bug fix description (#PR)

### Removed
- Removed feature description (#PR)

### Security
- Security fix description (#PR)
```

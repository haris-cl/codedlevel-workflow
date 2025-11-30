# Contributing to CodedLevel Workflow

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature`

## Development

### Running Locally

```bash
# Run CLI in development mode
npm run dev init test-project

# Build the CLI
npm run build

# Test the built CLI
npm start init test-project
```

### Project Structure

```
codedlevel-workflow/
├── cli/                    # CLI source code
│   ├── commands/          # CLI commands (init, add-feature, validate)
│   ├── generators/        # Project generators
│   ├── prompts/           # Interactive prompts
│   ├── templates/         # Template processor
│   └── utils/             # Utility functions
├── templates/             # Template files
│   ├── workflow/          # Workflow documentation templates
│   ├── claude/            # Claude Code templates
│   ├── nextjs/            # Next.js project templates
│   └── config/            # Configuration templates
└── docs/                  # Repository documentation
```

## Making Changes

### Adding New Features

1. Update prompts in `cli/prompts/` if adding user-facing options
2. Add templates in `templates/` directory
3. Update generators in `cli/generators/`
4. Update the init command in `cli/commands/init.ts`
5. Add tests for new functionality
6. Update documentation

### Modifying Templates

Templates use [Handlebars](https://handlebarsjs.com/) syntax:

```handlebars
{{PROJECT_NAME}}           - Variable substitution
{{#if IS_SAAS}}...{{/if}}  - Conditional sections
{{#each items}}...{{/each}} - Loops
```

Available helpers:
- `{{#if}}`, `{{#unless}}` - Conditionals
- `{{eq a b}}` - Equality check
- `{{or a b}}`, `{{and a b}}` - Logical operators

## Code Style

- Use TypeScript
- Follow existing patterns
- Run `npm run lint` before committing
- Format with Prettier

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: resolve bug
docs: update documentation
refactor: code improvements
test: add tests
chore: maintenance tasks
```

## Pull Requests

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Request review from maintainers

## Questions?

Open an issue for questions or discussions.

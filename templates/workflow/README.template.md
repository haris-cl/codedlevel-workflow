# {{PROJECT_NAME_DISPLAY}}

{{PROJECT_DESCRIPTION}}

## Overview

This is a **{{PROJECT_TYPE_DISPLAY}}** built with:

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS + shadcn/ui
{{#if IS_SAAS}}
- **Authentication**: Supabase Auth
{{#if HAS_STRIPE}}
- **Payments**: Stripe
{{/if}}
{{/if}}
{{#if IS_AGENT}}
- **AI**: {{AI_PROVIDER_LIST}}
{{/if}}

## Getting Started

### Prerequisites

- Node.js 20+
- npm or pnpm
- Supabase account

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd {{PROJECT_NAME}}

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Start the development server
npm run dev
```

### Environment Variables

Create a `.env.local` file with the following variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

{{#if HAS_STRIPE}}
# Stripe
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
{{/if}}

{{#if HAS_CLAUDE}}
# Anthropic
ANTHROPIC_API_KEY=your_anthropic_api_key
{{/if}}

{{#if HAS_OPENAI}}
# OpenAI
OPENAI_API_KEY=your_openai_api_key
{{/if}}

{{#if HAS_EMAIL}}
# Resend
RESEND_API_KEY=your_resend_api_key
{{/if}}
```

## Project Structure

```
{{PROJECT_NAME}}/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Protected dashboard routes
│   └── api/               # API routes
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── common/            # Shared components
│   └── features/          # Feature-specific components
├── lib/                   # Utility libraries
├── types/                 # TypeScript types
├── workflow/              # Project documentation
└── .claude/               # Claude Code configuration
```

## Development

```bash
# Start development server
npm run dev

# Run linting
npm run lint

# Run tests
npm run test

# Build for production
npm run build
```

## Workflow Documentation

This project uses the **CodedLevel Workflow** for structured development:

| Document | Purpose |
|----------|---------|
| [Requirements](./workflow/requirements.md) | Feature specifications and user stories |
| [Architecture](./workflow/architecture.md) | System design and technical decisions |
| [Implementation](./workflow/implementation.md) | Development guidelines and patterns |
| [Testing](./workflow/testing.md) | QA strategies and test coverage |
| [Security](./workflow/security.md) | Security measures and threat modeling |
| [Deployment](./workflow/deployment.md) | CI/CD and infrastructure |

## Claude Code Integration

This project is configured for Claude Code with:

- **CLAUDE.md**: Project instructions for Claude
- **Slash Commands**: `/requirements`, `/architecture`, `/implement`, `/test`, `/deploy`, `/review`
- **Hooks**: Auto-formatting and security checks

## License

MIT License - see [LICENSE](./LICENSE) for details.

---

Built with [CodedLevel Workflow](https://github.com/CodedLevel/codedlevel-workflow)

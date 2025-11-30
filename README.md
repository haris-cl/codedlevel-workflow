# CodedLevel Workflow

> Web App / Agent Workflow Generator - CLI for generating Claude Code-integrated Next.js projects

Create production-ready Next.js applications with built-in workflow documentation, Claude Code integration, and support for both SaaS and AI Agent applications.

## Features

- **Interactive CLI** - Step-by-step project generation with customizable options
- **SaaS Support** - Authentication, billing (Stripe), teams, and admin dashboards
- **AI Agent Support** - Claude/OpenAI integration, RAG, streaming, and conversation management
- **Claude Code Integration** - CLAUDE.md, slash commands, hooks, and MCP configuration
- **Workflow Documentation** - 15 comprehensive documentation templates for structured development
- **Modern Stack** - Next.js 14+, TypeScript, Tailwind CSS, Supabase, shadcn/ui

## Quick Start

```bash
npx create-codedlevel-app my-app
```

Or with options:

```bash
# Create a SaaS app
npx create-codedlevel-app my-saas --type=saas

# Create an AI agent app
npx create-codedlevel-app my-agent --type=agent

# Create with all defaults (hybrid app)
npx create-codedlevel-app my-app --yes
```

## CLI Options

```bash
npx create-codedlevel-app [project-name] [options]

Options:
  -t, --type <type>   Project type: saas, agent, or hybrid
  -y, --yes           Skip prompts and use defaults
  --no-git            Skip git initialization
  --no-install        Skip npm install
```

## Project Types

### SaaS Web Application
- User authentication (Supabase Auth)
- Database with RLS (Supabase PostgreSQL)
- Subscription billing (Stripe)
- Email service (Resend)
- Admin dashboard
- Team/organization support

### AI Agent Application
- Claude API integration
- OpenAI API integration
- Conversation history & persistence
- RAG/vector search (pgvector)
- Streaming responses
- Prompt template management

### Hybrid
All features from both SaaS and AI Agent applications.

## Generated Project Structure

```
my-app/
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
├── workflow/              # Project documentation (15 files)
├── .claude/               # Claude Code configuration
│   └── commands/          # 8 slash commands
├── CLAUDE.md              # Claude Code instructions
└── ...config files
```

## Workflow Documentation

Each generated project includes 15 comprehensive documentation files:

| Document | Purpose |
|----------|---------|
| requirements.md | Feature specifications and user stories |
| architecture.md | System design and technical decisions |
| implementation.md | Development guidelines and patterns |
| testing.md | QA strategies and test coverage |
| security.md | Security measures and threat modeling |
| deployment.md | CI/CD and infrastructure |
| sop.md | Standard operating procedures |
| standards.md | Coding standards and conventions |
| accessibility.md | WCAG compliance guidelines |
| seo.md | Search engine optimization |
| checklist.md | Development checklists |
| ai_guidelines.md | AI-assisted development guidelines |
| system_prompt.md | AI system prompt configuration |
| documentation_prompt.md | Documentation templates |

## Claude Code Integration

### Slash Commands

Generated projects include 8 workflow slash commands:

- `/requirements` - Review and update requirements
- `/architecture` - Discuss architectural decisions
- `/implement` - Get implementation guidance
- `/test` - Generate or review tests
- `/deploy` - Deployment checklist
- `/review` - Code review assistance
- `/refactor` - Refactoring guidance
- `/debug` - Debug issues

### Hooks

Optional hooks for enhanced development:
- Auto-format TypeScript files with Prettier
- Security checks for sensitive files

### MCP Servers

Optional MCP server configuration:
- Filesystem access
- Memory persistence
- Fetch capabilities (for agent projects)

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS + shadcn/ui
- **Authentication**: Supabase Auth
- **Payments**: Stripe (optional)
- **AI**: Anthropic Claude / OpenAI (optional)
- **Email**: Resend (optional)

## Commands

After creating a project:

```bash
# Navigate to project
cd my-app

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local

# Start development server
npm run dev

# Validate project structure
npx create-codedlevel-app validate
```

## Contributing

Contributions are welcome! Please read the [Contributing Guide](CONTRIBUTING.md) first.

## License

MIT License - see [LICENSE](LICENSE) for details.

---

Built by [CodedLevel](https://github.com/haris-cl)

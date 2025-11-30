import Handlebars from 'handlebars';
import type { ProjectType } from '../prompts/project-type.js';
import type { SelectedFeatures } from '../prompts/features.js';
import type { ClaudeConfig } from '../prompts/claude-config.js';

export interface TemplateVariables {
  // Basic Info
  PROJECT_NAME: string;
  PROJECT_NAME_DISPLAY: string;
  PROJECT_NAME_PASCAL: string;
  PROJECT_DESCRIPTION: string;
  AUTHOR: string;
  AUTHOR_EMAIL: string;
  YEAR: string;

  // Project Type
  PROJECT_TYPE: ProjectType;
  PROJECT_TYPE_DISPLAY: string;
  IS_SAAS: boolean;
  IS_AGENT: boolean;
  IS_HYBRID: boolean;

  // Features - SaaS
  HAS_AUTH: boolean;
  HAS_DATABASE: boolean;
  HAS_STRIPE: boolean;
  HAS_EMAIL: boolean;
  HAS_ADMIN: boolean;
  HAS_TEAMS: boolean;
  HAS_AUDIT: boolean;

  // Features - Agent
  HAS_CLAUDE: boolean;
  HAS_OPENAI: boolean;
  HAS_CONVERSATIONS: boolean;
  HAS_RAG: boolean;
  HAS_PROMPTS: boolean;
  HAS_STREAMING: boolean;
  HAS_MEMORY: boolean;
  HAS_TOOLS: boolean;
  AI_PROVIDER: string;
  AI_PROVIDER_LIST: string;

  // Features - Common
  HAS_SHADCN: boolean;
  HAS_FORMS: boolean;
  HAS_ANALYTICS: boolean;
  HAS_RATE_LIMITING: boolean;

  // Claude Code
  HAS_CLAUDE_MD: boolean;
  HAS_SLASH_COMMANDS: boolean;
  HAS_HOOKS: boolean;
  HAS_MCP: boolean;

  // Paths
  PROJECT_PATH: string;
}

// Register Handlebars helpers
Handlebars.registerHelper('eq', function (a, b) {
  return a === b;
});

Handlebars.registerHelper('neq', function (a, b) {
  return a !== b;
});

Handlebars.registerHelper('or', function (...args) {
  // Remove the options object at the end
  const values = args.slice(0, -1);
  return values.some(Boolean);
});

Handlebars.registerHelper('and', function (...args) {
  // Remove the options object at the end
  const values = args.slice(0, -1);
  return values.every(Boolean);
});

Handlebars.registerHelper('not', function (value) {
  return !value;
});

Handlebars.registerHelper('lowercase', function (str: string) {
  return str?.toLowerCase() || '';
});

Handlebars.registerHelper('uppercase', function (str: string) {
  return str?.toUpperCase() || '';
});

Handlebars.registerHelper('capitalize', function (str: string) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
});

// Convert kebab-case to Title Case
function toTitleCase(str: string): string {
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Convert kebab-case to PascalCase
function toPascalCase(str: string): string {
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

export function buildTemplateVariables(
  projectName: string,
  projectDescription: string,
  author: string,
  authorEmail: string,
  projectType: ProjectType,
  features: SelectedFeatures,
  claudeConfig: ClaudeConfig,
  projectPath: string
): TemplateVariables {
  const PROJECT_TYPE_DISPLAY: Record<ProjectType, string> = {
    saas: 'SaaS Web Application',
    agent: 'AI Agent Application',
    hybrid: 'Hybrid (SaaS + AI Agent)',
  };

  // Determine AI provider string
  const hasClaude = features.agent.includes('claude');
  const hasOpenai = features.agent.includes('openai');
  let aiProvider = '';
  let aiProviderList = '';
  if (hasClaude && hasOpenai) {
    aiProvider = 'Claude and OpenAI';
    aiProviderList = 'Anthropic Claude API, OpenAI API';
  } else if (hasClaude) {
    aiProvider = 'Claude';
    aiProviderList = 'Anthropic Claude API';
  } else if (hasOpenai) {
    aiProvider = 'OpenAI';
    aiProviderList = 'OpenAI API';
  }

  return {
    // Basic Info
    PROJECT_NAME: projectName,
    PROJECT_NAME_DISPLAY: toTitleCase(projectName),
    PROJECT_NAME_PASCAL: toPascalCase(projectName),
    PROJECT_DESCRIPTION: projectDescription,
    AUTHOR: author,
    AUTHOR_EMAIL: authorEmail || '',
    YEAR: new Date().getFullYear().toString(),

    // Project Type
    PROJECT_TYPE: projectType,
    PROJECT_TYPE_DISPLAY: PROJECT_TYPE_DISPLAY[projectType],
    IS_SAAS: projectType === 'saas' || projectType === 'hybrid',
    IS_AGENT: projectType === 'agent' || projectType === 'hybrid',
    IS_HYBRID: projectType === 'hybrid',

    // Features - SaaS
    HAS_AUTH: features.saas.includes('auth'),
    HAS_DATABASE: features.saas.includes('database'),
    HAS_STRIPE: features.saas.includes('stripe'),
    HAS_EMAIL: features.saas.includes('email'),
    HAS_ADMIN: features.saas.includes('admin'),
    HAS_TEAMS: features.saas.includes('teams'),
    HAS_AUDIT: features.saas.includes('audit'),

    // Features - Agent
    HAS_CLAUDE: hasClaude,
    HAS_OPENAI: hasOpenai,
    HAS_CONVERSATIONS: features.agent.includes('conversations'),
    HAS_RAG: features.agent.includes('rag'),
    HAS_PROMPTS: features.agent.includes('prompts'),
    HAS_STREAMING: features.agent.includes('streaming'),
    HAS_MEMORY: features.agent.includes('memory'),
    HAS_TOOLS: features.agent.includes('tools'),
    AI_PROVIDER: aiProvider,
    AI_PROVIDER_LIST: aiProviderList,

    // Features - Common
    HAS_SHADCN: features.common.includes('shadcn'),
    HAS_FORMS: features.common.includes('forms'),
    HAS_ANALYTICS: features.common.includes('analytics'),
    HAS_RATE_LIMITING: features.common.includes('rateLimit'),

    // Claude Code
    HAS_CLAUDE_MD: claudeConfig.features.includes('claudeMd'),
    HAS_SLASH_COMMANDS: claudeConfig.features.includes('slashCommands'),
    HAS_HOOKS: claudeConfig.features.includes('hooks'),
    HAS_MCP: claudeConfig.features.includes('mcp'),

    // Paths
    PROJECT_PATH: projectPath,
  };
}

export function processTemplate(
  templateContent: string,
  variables: TemplateVariables
): string {
  const template = Handlebars.compile(templateContent, { noEscape: true });
  return template(variables);
}

export function registerPartial(name: string, content: string): void {
  Handlebars.registerPartial(name, content);
}

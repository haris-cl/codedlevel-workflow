import inquirer from 'inquirer';
import { z } from 'zod';
import type { ProjectType } from './project-type.js';

// SaaS Features
export const saasFeatureSchema = z.enum([
  'auth',
  'database',
  'stripe',
  'email',
  'admin',
  'teams',
  'audit',
]);
export type SaaSFeature = z.infer<typeof saasFeatureSchema>;

export const SAAS_FEATURES: Array<{
  name: string;
  value: SaaSFeature;
  checked: boolean;
}> = [
  { name: 'Authentication (Supabase Auth)', value: 'auth', checked: true },
  { name: 'Database (Supabase PostgreSQL)', value: 'database', checked: true },
  { name: 'Stripe Billing & Subscriptions', value: 'stripe', checked: false },
  { name: 'Email Service (Resend)', value: 'email', checked: false },
  { name: 'Admin Dashboard', value: 'admin', checked: false },
  { name: 'Team/Organization Support', value: 'teams', checked: false },
  { name: 'Audit Logging', value: 'audit', checked: false },
];

// Agent Features
export const agentFeatureSchema = z.enum([
  'claude',
  'openai',
  'conversations',
  'rag',
  'prompts',
  'streaming',
  'memory',
  'tools',
]);
export type AgentFeature = z.infer<typeof agentFeatureSchema>;

export const AGENT_FEATURES: Array<{
  name: string;
  value: AgentFeature;
  checked: boolean;
}> = [
  { name: 'Claude API Integration', value: 'claude', checked: true },
  { name: 'OpenAI API Integration', value: 'openai', checked: false },
  {
    name: 'Conversation History & Persistence',
    value: 'conversations',
    checked: true,
  },
  {
    name: 'RAG/Vector Search (Supabase pgvector)',
    value: 'rag',
    checked: false,
  },
  { name: 'Prompt Template Management', value: 'prompts', checked: false },
  { name: 'Streaming Responses', value: 'streaming', checked: true },
  { name: 'Agent Memory (Long-term context)', value: 'memory', checked: false },
  { name: 'Tool/Function Calling', value: 'tools', checked: false },
];

// Common Features
export const commonFeatureSchema = z.enum([
  'shadcn',
  'forms',
  'analytics',
  'rateLimit',
]);
export type CommonFeature = z.infer<typeof commonFeatureSchema>;

export const COMMON_FEATURES: Array<{
  name: string;
  value: CommonFeature;
  checked: boolean;
}> = [
  { name: 'UI Components (shadcn/ui)', value: 'shadcn', checked: true },
  { name: 'Form Handling (react-hook-form + zod)', value: 'forms', checked: true },
  { name: 'Analytics (Vercel Analytics)', value: 'analytics', checked: false },
  { name: 'Rate Limiting', value: 'rateLimit', checked: false },
];

export interface SelectedFeatures {
  saas: SaaSFeature[];
  agent: AgentFeature[];
  common: CommonFeature[];
}

export async function promptFeatures(
  projectType: ProjectType
): Promise<SelectedFeatures> {
  const result: SelectedFeatures = {
    saas: [],
    agent: [],
    common: [],
  };

  // SaaS features (for saas and hybrid)
  if (projectType === 'saas' || projectType === 'hybrid') {
    const { saasFeatures } = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'saasFeatures',
        message: 'Select SaaS features:',
        choices: SAAS_FEATURES,
      },
    ]);
    result.saas = saasFeatures;
  }

  // Agent features (for agent and hybrid)
  if (projectType === 'agent' || projectType === 'hybrid') {
    const { agentFeatures } = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'agentFeatures',
        message: 'Select AI Agent features:',
        choices: AGENT_FEATURES,
      },
    ]);
    result.agent = agentFeatures;
  }

  // Common features (always)
  const { commonFeatures } = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'commonFeatures',
      message: 'Select common features:',
      choices: COMMON_FEATURES,
    },
  ]);
  result.common = commonFeatures;

  return result;
}

export function getDefaultFeatures(projectType: ProjectType): SelectedFeatures {
  const result: SelectedFeatures = {
    saas: [],
    agent: [],
    common: COMMON_FEATURES.filter((f) => f.checked).map((f) => f.value),
  };

  if (projectType === 'saas' || projectType === 'hybrid') {
    result.saas = SAAS_FEATURES.filter((f) => f.checked).map((f) => f.value);
  }

  if (projectType === 'agent' || projectType === 'hybrid') {
    result.agent = AGENT_FEATURES.filter((f) => f.checked).map((f) => f.value);
  }

  return result;
}

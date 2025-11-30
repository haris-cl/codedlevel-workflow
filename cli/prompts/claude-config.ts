import inquirer from 'inquirer';
import { z } from 'zod';

export const claudeFeatureSchema = z.enum([
  'claudeMd',
  'slashCommands',
  'hooks',
  'mcp',
]);
export type ClaudeFeature = z.infer<typeof claudeFeatureSchema>;

export const CLAUDE_FEATURES: Array<{
  name: string;
  value: ClaudeFeature;
  checked: boolean;
}> = [
  {
    name: 'CLAUDE.md (Project instructions for Claude Code)',
    value: 'claudeMd',
    checked: true,
  },
  {
    name: 'Workflow Slash Commands (/requirements, /implement, etc.)',
    value: 'slashCommands',
    checked: true,
  },
  {
    name: 'Development Hooks (auto-format, security checks)',
    value: 'hooks',
    checked: true,
  },
  {
    name: 'MCP Server Configuration (filesystem, memory)',
    value: 'mcp',
    checked: false,
  },
];

export interface ClaudeConfig {
  features: ClaudeFeature[];
}

export async function promptClaudeConfig(): Promise<ClaudeConfig> {
  const { features } = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'features',
      message: 'Select Claude Code integration features:',
      choices: CLAUDE_FEATURES,
    },
  ]);

  return { features };
}

export function getDefaultClaudeConfig(): ClaudeConfig {
  return {
    features: CLAUDE_FEATURES.filter((f) => f.checked).map((f) => f.value),
  };
}

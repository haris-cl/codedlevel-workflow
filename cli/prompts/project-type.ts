import inquirer from 'inquirer';
import { z } from 'zod';

export const projectTypeSchema = z.enum(['saas', 'agent', 'hybrid']);
export type ProjectType = z.infer<typeof projectTypeSchema>;

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  saas: 'SaaS Web Application',
  agent: 'AI Agent Application',
  hybrid: 'Hybrid (SaaS + AI Agent)',
};

export const PROJECT_TYPE_DESCRIPTIONS: Record<ProjectType, string> = {
  saas: 'User authentication, database, dashboards, subscriptions',
  agent: 'LLM integration, conversations, prompts, AI tools',
  hybrid: 'Full-featured app combining SaaS and AI Agent capabilities',
};

export async function promptProjectType(
  defaultType?: ProjectType
): Promise<ProjectType> {
  const { projectType } = await inquirer.prompt([
    {
      type: 'list',
      name: 'projectType',
      message: 'What type of application are you building?',
      default: defaultType,
      choices: [
        {
          name: `${PROJECT_TYPE_LABELS.saas} - ${PROJECT_TYPE_DESCRIPTIONS.saas}`,
          value: 'saas',
        },
        {
          name: `${PROJECT_TYPE_LABELS.agent} - ${PROJECT_TYPE_DESCRIPTIONS.agent}`,
          value: 'agent',
        },
        {
          name: `${PROJECT_TYPE_LABELS.hybrid} - ${PROJECT_TYPE_DESCRIPTIONS.hybrid}`,
          value: 'hybrid',
        },
      ],
    },
  ]);

  return projectTypeSchema.parse(projectType);
}

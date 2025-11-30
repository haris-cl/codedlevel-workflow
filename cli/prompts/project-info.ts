import inquirer from 'inquirer';
import { z } from 'zod';

export const projectInfoSchema = z.object({
  projectName: z
    .string()
    .min(1, 'Project name is required')
    .regex(
      /^[a-z0-9-]+$/,
      'Project name must be lowercase, alphanumeric with hyphens only'
    ),
  projectDescription: z.string().min(1, 'Description is required'),
  author: z.string().min(1, 'Author name is required'),
  authorEmail: z.string().email().optional().or(z.literal('')),
});

export type ProjectInfo = z.infer<typeof projectInfoSchema>;

export async function promptProjectInfo(
  defaultName?: string
): Promise<ProjectInfo> {
  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'projectName',
      message: 'What is your project name?',
      default: defaultName || 'my-app',
      validate: (input: string) => {
        if (!input) return 'Project name is required';
        if (!/^[a-z0-9-]+$/.test(input)) {
          return 'Project name must be lowercase, alphanumeric with hyphens only';
        }
        return true;
      },
    },
    {
      type: 'input',
      name: 'projectDescription',
      message: 'Describe your project in one sentence:',
      default: 'A Next.js application built with Claude Code',
    },
    {
      type: 'input',
      name: 'author',
      message: 'Author name:',
      default: process.env.USER || 'Developer',
    },
    {
      type: 'input',
      name: 'authorEmail',
      message: 'Author email (optional):',
      validate: (input: string) => {
        if (input && !input.includes('@')) {
          return 'Please enter a valid email or leave empty';
        }
        return true;
      },
    },
  ]);

  return projectInfoSchema.parse(answers);
}

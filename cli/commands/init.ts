import path from 'path';
import {
  promptProjectInfo,
  promptProjectType,
  promptFeatures,
  promptClaudeConfig,
  getDefaultFeatures,
  getDefaultClaudeConfig,
  type ProjectInfo,
  type ProjectType,
  type SelectedFeatures,
  type ClaudeConfig,
} from '../prompts/index.js';
import { buildTemplateVariables } from '../templates/processor.js';
import {
  generateWorkflowDocs,
  generateClaudeIntegration,
  generateConfigFiles,
  generateNextjsScaffold,
} from '../generators/index.js';
import {
  ensureDir,
  isDirectoryEmpty,
  pathExists,
} from '../utils/file-ops.js';
import { initGitRepo, createInitialCommit } from '../utils/git-ops.js';
import { logger, createSpinner, formatDuration } from '../utils/logger.js';
import chalk from 'chalk';
import inquirer from 'inquirer';

interface InitOptions {
  type?: string;
  yes?: boolean;
  git?: boolean;
  install?: boolean;
}

export async function initCommand(
  projectName: string | undefined,
  options: InitOptions
): Promise<void> {
  const startTime = Date.now();

  logger.blank();
  logger.header('Create CodedLevel App');

  // Step 1: Get project info
  let projectInfo: ProjectInfo;
  if (options.yes && projectName) {
    projectInfo = {
      projectName,
      projectDescription: 'A Next.js application built with Claude Code',
      author: process.env.USER || 'Developer',
      authorEmail: '',
    };
  } else {
    projectInfo = await promptProjectInfo(projectName);
  }

  // Check if directory exists and is not empty
  const projectPath = path.resolve(process.cwd(), projectInfo.projectName);

  if (await pathExists(projectPath)) {
    const isEmpty = await isDirectoryEmpty(projectPath);
    if (!isEmpty) {
      const { overwrite } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'overwrite',
          message: `Directory ${projectInfo.projectName} is not empty. Continue anyway?`,
          default: false,
        },
      ]);

      if (!overwrite) {
        logger.error('Aborted.');
        process.exit(1);
      }
    }
  }

  // Step 2: Get project type
  let projectType: ProjectType;
  if (options.type && ['saas', 'agent', 'hybrid'].includes(options.type)) {
    projectType = options.type as ProjectType;
  } else if (options.yes) {
    projectType = 'hybrid';
  } else {
    projectType = await promptProjectType();
  }

  // Step 3: Get features
  let features: SelectedFeatures;
  if (options.yes) {
    features = getDefaultFeatures(projectType);
  } else {
    features = await promptFeatures(projectType);
  }

  // Step 4: Get Claude config
  let claudeConfig: ClaudeConfig;
  if (options.yes) {
    claudeConfig = getDefaultClaudeConfig();
  } else {
    claudeConfig = await promptClaudeConfig();
  }

  // Build template variables
  const variables = buildTemplateVariables(
    projectInfo.projectName,
    projectInfo.projectDescription,
    projectInfo.author,
    projectInfo.authorEmail || '',
    projectType,
    features,
    claudeConfig,
    projectPath
  );

  // Show summary
  logger.blank();
  logger.box('Project Configuration', [
    `Name: ${chalk.cyan(projectInfo.projectName)}`,
    `Type: ${chalk.cyan(variables.PROJECT_TYPE_DISPLAY)}`,
    `Path: ${chalk.gray(projectPath)}`,
  ]);

  // Confirm before proceeding
  if (!options.yes) {
    const { proceed } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'proceed',
        message: 'Create project with these settings?',
        default: true,
      },
    ]);

    if (!proceed) {
      logger.error('Aborted.');
      process.exit(1);
    }
  }

  logger.blank();

  // Step 5: Generate project
  const spinner = createSpinner('Creating project structure...');
  spinner.start();

  try {
    // Create project directory
    await ensureDir(projectPath);

    // Generate Next.js scaffold
    spinner.text = 'Generating Next.js project structure...';
    await generateNextjsScaffold(projectPath, variables);

    // Generate config files
    spinner.text = 'Generating configuration files...';
    await generateConfigFiles(projectPath, variables);

    // Generate workflow docs
    spinner.text = 'Generating workflow documentation...';
    await generateWorkflowDocs(projectPath, variables);

    // Generate Claude integration
    spinner.text = 'Setting up Claude Code integration...';
    await generateClaudeIntegration(projectPath, variables);

    spinner.succeed('Project structure created');
  } catch (error) {
    spinner.fail('Failed to create project structure');
    console.error(error);
    process.exit(1);
  }

  // Step 6: Initialize git
  if (options.git !== false) {
    const gitSpinner = createSpinner('Initializing git repository...');
    gitSpinner.start();

    try {
      await initGitRepo(projectPath);
      await createInitialCommit(projectPath);
      gitSpinner.succeed('Git repository initialized');
    } catch (error) {
      gitSpinner.warn('Git initialization skipped (git may not be available)');
    }
  }

  // Done
  const duration = formatDuration(Date.now() - startTime);

  logger.blank();
  logger.success(`Project created successfully in ${duration}!`);
  logger.blank();

  logger.log(chalk.bold('Next steps:'));
  logger.blank();
  logger.code(`cd ${projectInfo.projectName}`);
  logger.code('npm install');
  logger.code('cp .env.example .env.local');
  logger.code('npm run dev');
  logger.blank();

  logger.log(chalk.gray('Configure your environment variables in .env.local'));
  logger.log(chalk.gray('Read CLAUDE.md for Claude Code integration guide'));
  logger.blank();
}

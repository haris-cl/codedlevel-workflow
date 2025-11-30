#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';
import { initCommand } from './commands/init.js';
import { addFeatureCommand } from './commands/add-feature.js';
import { validateCommand } from './commands/validate.js';

const program = new Command();

// Display banner
console.log(
  chalk.cyan(
    figlet.textSync('CodedLevel', {
      font: 'Standard',
      horizontalLayout: 'default',
    })
  )
);
console.log(chalk.gray('  Web App / Agent Workflow Generator\n'));

program
  .name('create-codedlevel-app')
  .description(
    'CLI for generating Claude Code-integrated Next.js projects with SaaS and AI Agent capabilities'
  )
  .version('1.0.0');

// Main init command
program
  .command('init [project-name]')
  .alias('create')
  .description('Initialize a new CodedLevel project')
  .option('-t, --type <type>', 'Project type: saas, agent, or hybrid')
  .option('-y, --yes', 'Skip prompts and use defaults')
  .option('--no-git', 'Skip git initialization')
  .option('--no-install', 'Skip npm install')
  .action(initCommand);

// Default command (when just project name is passed)
program
  .argument('[project-name]', 'Name of the project to create')
  .option('-t, --type <type>', 'Project type: saas, agent, or hybrid')
  .option('-y, --yes', 'Skip prompts and use defaults')
  .option('--no-git', 'Skip git initialization')
  .option('--no-install', 'Skip npm install')
  .action((projectName, options) => {
    if (projectName && !projectName.startsWith('-')) {
      initCommand(projectName, options);
    }
  });

// Add feature command
program
  .command('add <feature>')
  .description('Add a feature to an existing project')
  .option('-p, --path <path>', 'Path to project', '.')
  .action(addFeatureCommand);

// Validate command
program
  .command('validate')
  .description('Validate project structure and configuration')
  .option('-p, --path <path>', 'Path to project', '.')
  .action(validateCommand);

program.parse();

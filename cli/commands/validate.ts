import path from 'path';
import { pathExists } from '../utils/file-ops.js';
import { logger } from '../utils/logger.js';
import chalk from 'chalk';

interface ValidateOptions {
  path?: string;
}

interface ValidationResult {
  name: string;
  status: 'pass' | 'fail' | 'warn';
  message: string;
}

export async function validateCommand(options: ValidateOptions): Promise<void> {
  const projectPath = options.path || process.cwd();

  logger.blank();
  logger.header('Validate Project');
  logger.log(`Checking project at: ${chalk.gray(projectPath)}`);
  logger.blank();

  const results: ValidationResult[] = [];

  // Check essential files
  const essentialFiles = [
    { path: 'package.json', name: 'Package.json' },
    { path: 'tsconfig.json', name: 'TypeScript config' },
    { path: 'next.config.mjs', name: 'Next.js config' },
    { path: 'tailwind.config.ts', name: 'Tailwind config' },
    { path: 'app/layout.tsx', name: 'Root layout' },
    { path: 'app/page.tsx', name: 'Home page' },
  ];

  for (const file of essentialFiles) {
    const exists = await pathExists(path.join(projectPath, file.path));
    results.push({
      name: file.name,
      status: exists ? 'pass' : 'fail',
      message: exists ? 'Found' : 'Missing',
    });
  }

  // Check workflow documentation
  const workflowFiles = [
    'workflow/requirements.md',
    'workflow/architecture.md',
    'workflow/implementation.md',
  ];

  let workflowCount = 0;
  for (const file of workflowFiles) {
    if (await pathExists(path.join(projectPath, file))) {
      workflowCount++;
    }
  }

  results.push({
    name: 'Workflow docs',
    status: workflowCount === workflowFiles.length ? 'pass' : workflowCount > 0 ? 'warn' : 'fail',
    message: `${workflowCount}/${workflowFiles.length} found`,
  });

  // Check Claude integration
  const claudeFiles = [
    'CLAUDE.md',
    '.claude/commands',
  ];

  let claudeCount = 0;
  for (const file of claudeFiles) {
    if (await pathExists(path.join(projectPath, file))) {
      claudeCount++;
    }
  }

  results.push({
    name: 'Claude Code',
    status: claudeCount === claudeFiles.length ? 'pass' : claudeCount > 0 ? 'warn' : 'fail',
    message: claudeCount === claudeFiles.length ? 'Configured' : 'Partial',
  });

  // Check Supabase setup
  const supabaseFiles = [
    'lib/supabase/client.ts',
    'lib/supabase/server.ts',
  ];

  let supabaseCount = 0;
  for (const file of supabaseFiles) {
    if (await pathExists(path.join(projectPath, file))) {
      supabaseCount++;
    }
  }

  results.push({
    name: 'Supabase',
    status: supabaseCount === supabaseFiles.length ? 'pass' : supabaseCount > 0 ? 'warn' : 'fail',
    message: supabaseCount === supabaseFiles.length ? 'Configured' : 'Partial',
  });

  // Check environment
  const envExample = await pathExists(path.join(projectPath, '.env.example'));
  const envLocal = await pathExists(path.join(projectPath, '.env.local'));

  results.push({
    name: 'Environment',
    status: envLocal ? 'pass' : envExample ? 'warn' : 'fail',
    message: envLocal ? '.env.local exists' : envExample ? '.env.example only' : 'Missing',
  });

  // Display results
  const passCount = results.filter((r) => r.status === 'pass').length;
  const warnCount = results.filter((r) => r.status === 'warn').length;
  const failCount = results.filter((r) => r.status === 'fail').length;

  for (const result of results) {
    const icon =
      result.status === 'pass' ? chalk.green('✓') :
      result.status === 'warn' ? chalk.yellow('⚠') :
      chalk.red('✗');

    const statusColor =
      result.status === 'pass' ? chalk.green :
      result.status === 'warn' ? chalk.yellow :
      chalk.red;

    logger.log(`${icon} ${result.name}: ${statusColor(result.message)}`);
  }

  logger.blank();
  logger.log(
    `Results: ${chalk.green(passCount + ' passed')}, ${chalk.yellow(warnCount + ' warnings')}, ${chalk.red(failCount + ' failed')}`
  );
  logger.blank();

  if (failCount > 0) {
    logger.warning('Some validation checks failed. Please review the issues above.');
  } else if (warnCount > 0) {
    logger.info('Project validation passed with warnings.');
  } else {
    logger.success('Project validation passed!');
  }

  logger.blank();
}

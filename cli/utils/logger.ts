import chalk from 'chalk';
import ora, { type Ora } from 'ora';

export const logger = {
  info: (message: string) => {
    console.log(chalk.blue('ℹ'), message);
  },

  success: (message: string) => {
    console.log(chalk.green('✓'), message);
  },

  warning: (message: string) => {
    console.log(chalk.yellow('⚠'), message);
  },

  error: (message: string) => {
    console.log(chalk.red('✗'), message);
  },

  log: (message: string) => {
    console.log(message);
  },

  blank: () => {
    console.log();
  },

  header: (title: string) => {
    console.log();
    console.log(chalk.bold.cyan(`━━━ ${title} ━━━`));
    console.log();
  },

  step: (step: number, total: number, message: string) => {
    console.log(chalk.gray(`[${step}/${total}]`), message);
  },

  list: (items: string[]) => {
    items.forEach((item) => {
      console.log(chalk.gray('  •'), item);
    });
  },

  code: (code: string) => {
    console.log(chalk.cyan(`  $ ${code}`));
  },

  box: (title: string, content: string[]) => {
    const maxWidth = Math.max(
      title.length,
      ...content.map((c) => c.length)
    );
    const border = '─'.repeat(maxWidth + 4);

    console.log();
    console.log(chalk.gray(`┌${border}┐`));
    console.log(chalk.gray('│'), chalk.bold(title.padEnd(maxWidth + 2)), chalk.gray('│'));
    console.log(chalk.gray(`├${border}┤`));
    content.forEach((line) => {
      console.log(chalk.gray('│'), line.padEnd(maxWidth + 2), chalk.gray('│'));
    });
    console.log(chalk.gray(`└${border}┘`));
    console.log();
  },
};

export function createSpinner(text: string): Ora {
  return ora({
    text,
    spinner: 'dots',
  });
}

export function formatDuration(ms: number): string {
  if (ms < 1000) {
    return `${ms}ms`;
  }
  const seconds = Math.floor(ms / 1000);
  if (seconds < 60) {
    return `${seconds}s`;
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${remainingSeconds}s`;
}

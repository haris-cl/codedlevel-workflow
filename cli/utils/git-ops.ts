import { simpleGit, type SimpleGit } from 'simple-git';
import { pathExists } from './file-ops.js';
import path from 'path';

export async function initGitRepo(projectPath: string): Promise<void> {
  const git: SimpleGit = simpleGit(projectPath);
  await git.init();
}

export async function isGitRepo(projectPath: string): Promise<boolean> {
  const gitDir = path.join(projectPath, '.git');
  return pathExists(gitDir);
}

export async function createInitialCommit(
  projectPath: string,
  message: string = 'Initial commit from create-codedlevel-app'
): Promise<void> {
  const git: SimpleGit = simpleGit(projectPath);

  // Add all files
  await git.add('.');

  // Create initial commit
  await git.commit(message);
}

export async function getGitConfig(
  key: string
): Promise<string | undefined> {
  try {
    const git: SimpleGit = simpleGit();
    const config = await git.getConfig(key);
    return config.value || undefined;
  } catch {
    return undefined;
  }
}

export async function getGitUserName(): Promise<string | undefined> {
  return getGitConfig('user.name');
}

export async function getGitUserEmail(): Promise<string | undefined> {
  return getGitConfig('user.email');
}

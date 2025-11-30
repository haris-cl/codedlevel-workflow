import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get the root directory of the CLI package
export function getCliRoot(): string {
  // Navigate up from cli/utils to the root
  return path.resolve(__dirname, '..', '..');
}

// Get the templates directory
export function getTemplatesDir(): string {
  return path.join(getCliRoot(), 'templates');
}

// Check if a directory exists and is empty
export async function isDirectoryEmpty(dir: string): Promise<boolean> {
  try {
    const files = await fs.readdir(dir);
    // Filter out hidden files like .DS_Store
    const visibleFiles = files.filter((f) => !f.startsWith('.'));
    return visibleFiles.length === 0;
  } catch {
    return true; // Directory doesn't exist, treat as empty
  }
}

// Create a directory if it doesn't exist
export async function ensureDir(dir: string): Promise<void> {
  await fs.ensureDir(dir);
}

// Write a file with content
export async function writeFile(
  filePath: string,
  content: string
): Promise<void> {
  await fs.ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, content, 'utf-8');
}

// Read a file
export async function readFile(filePath: string): Promise<string> {
  return fs.readFile(filePath, 'utf-8');
}

// Copy a file or directory
export async function copy(src: string, dest: string): Promise<void> {
  await fs.copy(src, dest);
}

// Check if a path exists
export async function pathExists(filePath: string): Promise<boolean> {
  return fs.pathExists(filePath);
}

// Read a template file from the templates directory
export async function readTemplate(
  templatePath: string
): Promise<string> {
  const fullPath = path.join(getTemplatesDir(), templatePath);
  return readFile(fullPath);
}

// Get all files in a directory recursively
export async function getFilesRecursively(
  dir: string,
  baseDir?: string
): Promise<string[]> {
  const base = baseDir || dir;
  const files: string[] = [];

  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = path.relative(base, fullPath);

    if (entry.isDirectory()) {
      const subFiles = await getFilesRecursively(fullPath, base);
      files.push(...subFiles);
    } else {
      files.push(relativePath);
    }
  }

  return files;
}

// Remove .template from filename
export function removeTemplateExtension(filename: string): string {
  return filename.replace('.template', '');
}

// Get the output path for a template file
export function getOutputPath(
  templatePath: string,
  outputDir: string
): string {
  const cleanPath = removeTemplateExtension(templatePath);
  return path.join(outputDir, cleanPath);
}

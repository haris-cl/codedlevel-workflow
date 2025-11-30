import path from 'path';
import { readTemplate, writeFile } from '../utils/file-ops.js';
import { processTemplate, type TemplateVariables } from '../templates/processor.js';

const SLASH_COMMANDS = [
  'requirements.template.md',
  'architecture.template.md',
  'implement.template.md',
  'test.template.md',
  'deploy.template.md',
  'review.template.md',
  'refactor.template.md',
  'debug.template.md',
];

export async function generateClaudeIntegration(
  outputDir: string,
  variables: TemplateVariables
): Promise<void> {
  const claudeDir = path.join(outputDir, '.claude');
  const commandsDir = path.join(claudeDir, 'commands');

  // Generate CLAUDE.md
  if (variables.HAS_CLAUDE_MD) {
    const claudeMdTemplate = await readTemplate('claude/CLAUDE.template.md');
    const claudeMdContent = processTemplate(claudeMdTemplate, variables);
    await writeFile(path.join(outputDir, 'CLAUDE.md'), claudeMdContent);
  }

  // Generate slash commands
  if (variables.HAS_SLASH_COMMANDS) {
    for (const commandFile of SLASH_COMMANDS) {
      const templatePath = path.join('claude/commands', commandFile);
      const outputFileName = commandFile.replace('.template', '');
      const outputPath = path.join(commandsDir, outputFileName);

      try {
        const templateContent = await readTemplate(templatePath);
        const processedContent = processTemplate(templateContent, variables);
        await writeFile(outputPath, processedContent);
      } catch (error) {
        console.error(`Failed to generate command ${outputFileName}:`, error);
        throw error;
      }
    }
  }

  // Generate settings.json
  if (variables.HAS_HOOKS) {
    const settingsTemplate = await readTemplate('claude/settings.template.json');
    const settingsContent = processTemplate(settingsTemplate, variables);
    await writeFile(path.join(claudeDir, 'settings.json'), settingsContent);
  }

  // Generate .mcp.json (at project root)
  if (variables.HAS_MCP) {
    const mcpTemplate = await readTemplate('claude/mcp.template.json');
    const mcpContent = processTemplate(mcpTemplate, variables);
    await writeFile(path.join(outputDir, '.mcp.json'), mcpContent);
  }
}

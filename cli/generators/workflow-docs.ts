import path from 'path';
import { readTemplate, writeFile } from '../utils/file-ops.js';
import { processTemplate, type TemplateVariables } from '../templates/processor.js';

const WORKFLOW_FILES = [
  'README.template.md',
  'ai_guidelines.template.md',
  'requirements.template.md',
  'architecture.template.md',
  'implementation.template.md',
  'testing.template.md',
  'security.template.md',
  'deployment.template.md',
  'sop.template.md',
  'standards.template.md',
  'accessibility.template.md',
  'seo.template.md',
  'checklist.template.md',
  'documentation_prompt.template.md',
  'system_prompt.template.md',
];

export async function generateWorkflowDocs(
  outputDir: string,
  variables: TemplateVariables
): Promise<void> {
  const workflowDir = path.join(outputDir, 'workflow');

  for (const templateFile of WORKFLOW_FILES) {
    const templatePath = path.join('workflow', templateFile);
    const outputFileName = templateFile.replace('.template', '');
    const outputPath = path.join(workflowDir, outputFileName);

    try {
      const templateContent = await readTemplate(templatePath);
      const processedContent = processTemplate(templateContent, variables);
      await writeFile(outputPath, processedContent);
    } catch (error) {
      console.error(`Failed to generate ${outputFileName}:`, error);
      throw error;
    }
  }
}

import path from 'path';
import { readTemplate, writeFile } from '../utils/file-ops.js';
import { processTemplate, type TemplateVariables } from '../templates/processor.js';

interface ConfigFile {
  templatePath: string;
  outputPath: string;
}

const CONFIG_FILES: ConfigFile[] = [
  { templatePath: 'config/package.template.json', outputPath: 'package.json' },
  { templatePath: 'config/tsconfig.template.json', outputPath: 'tsconfig.json' },
  { templatePath: 'config/tailwind.config.template.ts', outputPath: 'tailwind.config.ts' },
  { templatePath: 'config/.env.template', outputPath: '.env.example' },
  { templatePath: 'config/.gitignore.template', outputPath: '.gitignore' },
  { templatePath: 'config/middleware.template.ts', outputPath: 'middleware.ts' },
];

export async function generateConfigFiles(
  outputDir: string,
  variables: TemplateVariables
): Promise<void> {
  for (const configFile of CONFIG_FILES) {
    const outputPath = path.join(outputDir, configFile.outputPath);

    try {
      const templateContent = await readTemplate(configFile.templatePath);
      const processedContent = processTemplate(templateContent, variables);
      await writeFile(outputPath, processedContent);
    } catch (error) {
      console.error(`Failed to generate ${configFile.outputPath}:`, error);
      throw error;
    }
  }

  // Create next.config.mjs
  const nextConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
`;
  await writeFile(path.join(outputDir, 'next.config.mjs'), nextConfig);

  // Create postcss.config.mjs
  const postcssConfig = `/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
`;
  await writeFile(path.join(outputDir, 'postcss.config.mjs'), postcssConfig);
}

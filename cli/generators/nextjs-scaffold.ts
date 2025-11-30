import path from 'path';
import { readTemplate, writeFile, ensureDir } from '../utils/file-ops.js';
import { processTemplate, type TemplateVariables } from '../templates/processor.js';

export async function generateNextjsScaffold(
  outputDir: string,
  variables: TemplateVariables
): Promise<void> {
  // Create directory structure
  const directories = [
    'app',
    'app/(auth)/login',
    'app/(auth)/register',
    'app/(dashboard)/dashboard',
    'app/api/health',
    'components/ui',
    'components/common',
    'components/features',
    'lib/supabase',
    'types',
    'hooks',
    'config',
    'public',
  ];

  // Add SaaS-specific directories
  if (variables.IS_SAAS) {
    directories.push('app/(dashboard)/settings');
    if (variables.HAS_STRIPE) {
      directories.push('app/(dashboard)/billing');
      directories.push('app/api/webhooks/stripe');
    }
  }

  // Add Agent-specific directories
  if (variables.IS_AGENT) {
    directories.push('app/(dashboard)/chat');
    directories.push('app/(dashboard)/chat/[conversationId]');
    directories.push('app/api/ai/chat');
    if (variables.HAS_RAG) {
      directories.push('app/api/ai/embeddings');
    }
  }

  for (const dir of directories) {
    await ensureDir(path.join(outputDir, dir));
  }

  // Generate core files from templates
  const coreFiles = [
    { template: 'nextjs/app/layout.template.tsx', output: 'app/layout.tsx' },
    { template: 'nextjs/app/page.template.tsx', output: 'app/page.tsx' },
    { template: 'nextjs/lib/supabase/client.template.ts', output: 'lib/supabase/client.ts' },
    { template: 'nextjs/lib/supabase/server.template.ts', output: 'lib/supabase/server.ts' },
    { template: 'nextjs/lib/supabase/middleware.template.ts', output: 'lib/supabase/middleware.ts' },
    { template: 'nextjs/lib/utils.template.ts', output: 'lib/utils.ts' },
  ];

  for (const file of coreFiles) {
    try {
      const templateContent = await readTemplate(file.template);
      const processedContent = processTemplate(templateContent, variables);
      await writeFile(path.join(outputDir, file.output), processedContent);
    } catch (error) {
      console.error(`Failed to generate ${file.output}:`, error);
      throw error;
    }
  }

  // Generate globals.css
  const globalsCSS = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
`;
  await writeFile(path.join(outputDir, 'app/globals.css'), globalsCSS);

  // Generate API health endpoint
  const healthRoute = `import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
}
`;
  await writeFile(path.join(outputDir, 'app/api/health/route.ts'), healthRoute);

  // Generate types/index.ts
  const typesIndex = `export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}
`;
  await writeFile(path.join(outputDir, 'types/index.ts'), typesIndex);

  // Generate basic dashboard page
  const dashboardPage = `export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="text-gray-600 mt-2">Welcome to ${variables.PROJECT_NAME_DISPLAY}!</p>
    </div>
  );
}
`;
  await writeFile(path.join(outputDir, 'app/(dashboard)/dashboard/page.tsx'), dashboardPage);

  // Generate dashboard layout
  const dashboardLayout = `export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <span className="font-semibold text-xl">${variables.PROJECT_NAME_DISPLAY}</span>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
`;
  await writeFile(path.join(outputDir, 'app/(dashboard)/layout.tsx'), dashboardLayout);
}

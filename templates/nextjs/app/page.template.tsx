import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          {{PROJECT_NAME_DISPLAY}}
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          {{PROJECT_DESCRIPTION}}
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          {{#if HAS_AUTH}}
          <Link
            href="/login"
            className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Get started
          </Link>
          {{/if}}
          <Link href="/dashboard" className="text-sm font-semibold leading-6">
            Dashboard <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';

const TARGET_PATH = '/blog/how-to-create-an-ai-agent-for-your-business/';

export const metadata: Metadata = {
  title: 'How to create an AI agent for your business',
  robots: { index: false, follow: true },
};

export default function LegacyBlogRedirectPage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-prose flex-col items-start justify-center px-gutter py-16 text-prose text-ink">
      <meta httpEquiv="refresh" content={`0;url=${TARGET_PATH}`} />
      <p className="mb-3 text-muted">This post has moved.</p>
      <Link
        href={TARGET_PATH}
        className="text-ink underline decoration-mercor underline-offset-4 hover:text-mercor-deep"
      >
        Continue to &quot;How to create an AI agent for your business&quot; &rarr;
      </Link>
    </main>
  );
}

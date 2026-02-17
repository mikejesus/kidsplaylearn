/**
 * Individual Guide Display Page
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { EmailSubscribe } from '@/components/forms/EmailSubscribe';
import { AdPlaceholder } from '@/components/ads/AdPlaceholder';
import { MDXComponents } from '@/components/mdx/MDXComponents';

// Get guide content
async function getGuide(slug: string) {
  try {
    const guidesDirectory = path.join(process.cwd(), 'content/guides');
    const filePath = path.join(guidesDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    return { frontmatter: data, content };
  } catch (error) {
    return null;
  }
}

// Generate static params for all guides
export async function generateStaticParams() {
  const guidesDirectory = path.join(process.cwd(), 'content/guides');
  const files = fs.readdirSync(guidesDirectory);

  return files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => ({
      slug: file.replace('.mdx', ''),
    }));
}

// Generate metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = await getGuide(slug);

  if (!guide) {
    return {
      title: 'Guide Not Found',
    };
  }

  return {
    title: `${guide.frontmatter.title} | KidsFocusLearn`,
    description: guide.frontmatter.description,
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = await getGuide(slug);

  if (!guide) {
    notFound();
  }

  const { frontmatter, content } = guide;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <nav className="mb-4 text-sm">
              <Link href="/" className="hover:underline opacity-80">Home</Link>
              {' > '}
              <Link href="/guides" className="hover:underline opacity-80">Learning Guides</Link>
              {' > '}
              <span>{frontmatter.category}</span>
            </nav>

            {/* Category Badge */}
            <div className="mb-4">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                {frontmatter.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
              {frontmatter.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-6 text-sm opacity-90">
              <span>📅 {frontmatter.date}</span>
              <span>⏱️ {frontmatter.readTime}</span>
              <span>👶 Ages {frontmatter.age}</span>
              <span>✍️ {frontmatter.author}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Ad Placement */}
          <div className="flex justify-center mb-8">
            <AdPlaceholder size="leaderboard" />
          </div>

          {/* Article Content */}
          <article className="bg-white rounded-3xl p-8 md:p-12 shadow-lg max-w-none">
            <MDXRemote source={content} components={MDXComponents} />
          </article>

          {/* Ad Placement */}
          <div className="flex justify-center my-12">
            <AdPlaceholder size="banner" />
          </div>

          {/* Tags */}
          <div className="bg-white rounded-3xl p-6 shadow-lg mb-8">
            <h3 className="font-bold text-lg mb-4">Topics Covered:</h3>
            <div className="flex flex-wrap gap-2">
              {frontmatter.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Games CTA */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 mb-8 text-center">
            <h3 className="text-2xl font-bold font-display mb-4">
              Practice What You've Learned!
            </h3>
            <p className="text-gray-700 mb-6">
              Reinforce these concepts with our interactive educational games
            </p>
            <Link
              href="/games"
              className="inline-block bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-all hover:scale-105"
            >
              Explore Games →
            </Link>
          </div>

          {/* Newsletter Subscribe */}
          <EmailSubscribe
            variant="compact"
            title="Get More Learning Guides!"
            description="Subscribe for new guides, tips, and educational resources delivered weekly."
          />

          {/* Navigation */}
          <div className="mt-12 flex justify-between items-center">
            <Link
              href="/guides"
              className="text-primary hover:underline font-semibold"
            >
              ← All Guides
            </Link>
            <Link
              href="/contact"
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Suggest a Topic →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

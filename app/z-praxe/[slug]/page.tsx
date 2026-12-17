import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation, Footer } from "@/components/layout";
import { Container } from "@/components/ui";
import { Markdown } from "@/components/ui/Markdown";
import { getArticles, getArticle, formatDate } from "@/lib/articles";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    alternates: { canonical: `/z-praxe/${article.slug}` },
    title: `${article.title} | maXmedia`,
    description: article.perex || undefined,
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <Navigation showArticles solid />

      <main className="pt-32 pb-20">
        <Container size="narrow">
          <Link
            href="/z-praxe"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition-colors focus-visible:outline-2 focus-visible:outline-primary"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Všechny články
          </Link>

          <article>
            <p className="text-gray-500 mb-3">{formatDate(article.date)}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{article.title}</h1>
            {article.perex && (
              <p className="text-xl text-gray-600 leading-relaxed mb-10">{article.perex}</p>
            )}
            <Markdown source={article.body} />
          </article>

          <div className="mt-16 rounded-2xl bg-gray-100 p-8 text-center">
            <p className="text-lg text-gray-700 mb-4">Řešíte podobnou věc?</p>
            <Link
              href="/#kontakt"
              className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors active:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Ozvěte se nám
            </Link>
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}

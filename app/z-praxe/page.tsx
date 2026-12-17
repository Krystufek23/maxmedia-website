import type { Metadata } from "next";
import Link from "next/link";
import { Navigation, Footer } from "@/components/layout";
import { Container } from "@/components/ui";
import { getArticles, formatDate } from "@/lib/articles";

export const metadata: Metadata = {
  alternates: { canonical: "/z-praxe" },
  title: "Z praxe | maXmedia",
  description:
    "Krátké články z práce PR agentury maXmedia: na čem pracujeme, co vyšlo v médiích a co jsme se naučili.",
};

export default function ArticlesPage() {
  const articles = getArticles();

  return (
    <>
      <Navigation showArticles={articles.length > 0} solid />

      <main className="pt-32 pb-20">
        <Container size="narrow">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Z praxe</h1>
          <p className="text-lg md:text-xl text-gray-600 mb-12">
            Na čem pracujeme, co vyšlo a co jsme se cestou naučili.
          </p>

          {articles.length === 0 ? (
            <p className="text-gray-500">První články tu přibudou brzy.</p>
          ) : (
            <ul className="space-y-6">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/z-praxe/${a.slug}`}
                    className="group block rounded-2xl bg-white p-6 md:p-8 shadow-card transition-[box-shadow,transform] duration-300 hover:shadow-card-hover hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <p className="text-sm text-gray-500 mb-2">{formatDate(a.date)}</p>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3 transition-colors group-hover:text-primary">
                      {a.title}
                    </h2>
                    {a.perex && <p className="text-gray-600 leading-relaxed">{a.perex}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </main>

      <Footer />
    </>
  );
}

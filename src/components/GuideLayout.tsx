import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import GuideFaq from "@/components/GuideFaq";
import { seoGuides } from "@/content/guides";
import type { FaqItem } from "@/content/faqs";
import type { ReactNode } from "react";

type GuideLayoutProps = {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  faqs: readonly FaqItem[];
  currentPath: string;
  children: ReactNode;
};

export default function GuideLayout({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  faqs,
  currentPath,
  children,
}: GuideLayoutProps) {
  const related = seoGuides.filter((guide) => guide.path !== currentPath);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <section className="pt-32 pb-16 bg-[#f5f5f7]">
        <div className="max-w-[980px] mx-auto px-6">
          <p className="text-sm font-medium text-blue-500 mb-3">{eyebrow}</p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] mb-5">{title}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">{intro}</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-[980px] mx-auto px-6 -mt-2">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-64 md:h-80 object-cover rounded-3xl"
            width={1920}
            height={1280}
          />
        </div>
      </section>

      <article className="max-w-[980px] mx-auto px-6 py-16 space-y-12">{children}</article>

      <GuideFaq faqs={faqs} />

      <section className="py-16 bg-[#f8f8fb]">
        <div className="max-w-[980px] mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-6">Related guides</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {related.map((guide) => (
              <Link
                key={guide.path}
                to={`${guide.path}/`}
                className="rounded-3xl border border-black/10 bg-white p-5 hover:shadow-md transition"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-500 mb-2">{guide.type}</p>
                <h3 className="font-semibold mb-2">{guide.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{guide.summary}</p>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            See also{" "}
            <Link to="/how-it-works/" className="text-blue-500 hover:underline">
              how node works
            </Link>
            , the{" "}
            <Link to="/product/" className="text-blue-500 hover:underline">
              product overview
            </Link>{" "}
            and{" "}
            <Link to="/resources/" className="text-blue-500 hover:underline">
              all resources
            </Link>
            .
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export function GuideSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-3xl font-semibold mb-4">{title}</h2>
      <div className="space-y-4 text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

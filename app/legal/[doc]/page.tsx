import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { getLegal, getLegalSlugs } from "@/lib/content";

type Params = { params: Promise<{ doc: string }> };

export function generateStaticParams() {
  return getLegalSlugs().map((doc) => ({ doc }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { doc } = await params;
  if (!getLegalSlugs().includes(doc)) return {};
  const { meta } = getLegal(doc);
  return { title: meta.title, description: meta.excerpt };
}

export default async function LegalDoc({ params }: Params) {
  const { doc } = await params;
  if (!getLegalSlugs().includes(doc)) notFound();
  const { meta, content } = getLegal(doc);

  return (
    <>
      <PageHero eyebrow="Legal" title={meta.title} subtitle={`Last updated: ${meta.updated}`} />

      <Section tone="light" spacing="lg">
        <article className="max-w-2xl">
          <MDXRemote source={content} components={mdxComponents} />
        </article>
      </Section>
    </>
  );
}

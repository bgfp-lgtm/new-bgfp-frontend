import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaArrowLeft,
  FaCalendar,
  FaImage,
  FaTag,
  FaUser,
} from "react-icons/fa";
import Markdown, { type Components } from "react-markdown";
import ShareButton from "@/components/blog/ShareButton";
import CTASectionTwo from "@/components/CTASectionTwo";
import JsonLd from "@/components/JsonLd";
import { getBlogBySlug, getBlogs } from "@/data/loader";
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
  fitDescription,
} from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Posts are built ahead of time and refreshed hourly, so they open at once
// instead of being rendered on every visit.
export const revalidate = 3600;

export async function generateStaticParams() {
  const { data } = await getBlogs();
  return (data ?? []).map((post: { slug: string }) => ({ slug: post.slug }));
}

/*
 * Styles for post bodies. The page uses `prose` classes, but the Tailwind
 * typography plugin is not installed, so headings, lists and links are
 * styled here.
 */
const markdownComponents: Components = {
  h2: ({ children }) => (
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-4 leading-tight">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mt-8 mb-3">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-lg text-gray-700 leading-relaxed mb-5">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-6 space-y-2 mb-6 text-lg text-gray-700 marker:text-red-600">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-6 space-y-2 mb-6 text-lg text-gray-700 marker:text-red-600 marker:font-semibold">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-relaxed pl-1">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-gray-900">{children}</strong>
  ),
  em: ({ children }) => <em className="text-gray-500">{children}</em>,
  hr: () => <hr className="my-10 border-gray-200" />,
  a: ({ href, children }) => {
    const external = href?.startsWith("http");
    return (
      <a
        href={href}
        className="text-red-600 underline underline-offset-4 hover:text-red-700"
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  },
  img: ({ src, alt }) => (
    // biome-ignore lint/performance/noImgElement: inline post images of unknown size
    <img
      src={typeof src === "string" ? src : undefined}
      alt={alt || ""}
      loading="lazy"
      className="mx-auto my-6 max-h-[640px] w-auto rounded-xl"
    />
  ),
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getBlogBySlug(slug);
  const post = data?.[0];

  // The `blog` content type has no Strapi `seo` component, so metadata is
  // derived from the post itself.
  return buildMetadata({
    path: `/blog/${slug}`,
    fallbackTitle: post?.title
      ? `${post.metaTitle || post.title} | Birthgiver Film Productions`
      : "Blog | Birthgiver Film Productions",
    fallbackDescription:
      post?.subtitle ||
      "Insights on film production, video marketing and creative strategy from the Birthgiver Film Productions team.",
    ogType: "article",
    image: post?.image?.absoluteUrl || post?.image?.url,
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;

  const { data } = await getBlogBySlug(slug);
  const post = data?.[0];
  if (!post) return notFound();

  const NoImagePlaceholder = () => (
    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
      <div className="text-center text-gray-500">
        <FaImage className="mx-auto w-12 h-12 mb-2" />
        <span>No Image Available</span>
      </div>
    </div>
  );

  const structuredData = [
    blogPostingJsonLd({
      slug,
      title: post.title,
      description: post.subtitle ? fitDescription(post.subtitle) : null,
      image: post.image?.absoluteUrl || post.image?.url,
      datePublished: post.date || post.publishedAt,
      dateModified: post.updatedAt,
    }),
    breadcrumbJsonLd([
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${slug}` },
    ]),
  ];

  return (
    <div className="min-h-screen bg-gray-950">
      <JsonLd data={structuredData} />
      {/* Back Button */}
      <div className="w-full px-4 md:px-20 pt-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-200 mb-8 group"
          >
            <FaArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </div>

      <div className="w-full px-4 md:px-20 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Blog Post Card */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
            {/* Featured Image */}
            <div className="relative aspect-video max-h-[640px] w-full overflow-hidden bg-zinc-200">
              {post.image?.url ? (
                <>
                  <Image
                    width={1200}
                    height={630}
                    priority
                    sizes="(min-width: 960px) 896px, 100vw"
                    src={post.image.url}
                    alt={post.image.alt || post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>
                </>
              ) : (
                <NoImagePlaceholder />
              )}
            </div>

            {/* Post Content */}
            <div className="p-8 md:p-12">
              {/* Post Title */}
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {post.title}
              </h1>

              {/* Post Subtitle */}
              {post.subtitle && (
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  {post.subtitle}
                </p>
              )}

              {/* Post Metadata */}
              <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                <div className="flex items-center gap-2 text-gray-500">
                  <FaUser className="w-4 h-4" />
                  <span>
                    By{" "}
                    {post.by && post.by !== "BGFP"
                      ? post.by
                      : "Birthgiver Film Productions"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <FaCalendar className="w-4 h-4" />
                  <span>
                    {new Date(post.date).toLocaleDateString("en-GB", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <FaTag className="w-4 h-4" />
                  <span>{post.category || "Insights"}</span>
                </div>
                <ShareButton
                  title={post.title}
                  className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors duration-200 ml-auto"
                />
              </div>

              {/* Post Content */}
              <div className="prose prose-lg prose-gray max-w-none">
                <Markdown components={markdownComponents}>
                  {post?.content || ""}
                </Markdown>
              </div>

              {/* Post Footer */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors duration-200 font-medium group"
                  >
                    <FaArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
                    <span>Back to All Posts</span>
                  </Link>

                  <ShareButton
                    title={post.title}
                    label="Share Article"
                    className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors duration-200 font-medium"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <CTASectionTwo />
      </div>

      {/* CTA Section */}
    </div>
  );
}

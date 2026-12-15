import JsonLd from "@/components/JsonLd";
import { type Faq, faqJsonLd } from "@/lib/seo";

/**
 * Visible FAQ + matching FAQPage JSON-LD. Uses native <details> so it needs
 * no client JavaScript, and every answer is in the server-rendered HTML for
 * search engines and AI answer engines to quote.
 */
export default function FaqSection({
  faqs,
  title = "Frequently asked questions",
  intro,
}: {
  faqs: Faq[];
  title?: string;
  intro?: string;
}) {
  if (faqs.length === 0) return null;

  return (
    <section className="w-full bg-white py-16 md:py-24" aria-labelledby="faq">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <span className="text-red-600 font-mono text-xs font-bold uppercase tracking-widest mb-4 block text-center">
          FAQ
        </span>
        <h2
          id="faq"
          className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 text-center mb-4"
        >
          {title}
        </h2>
        {intro && (
          <p className="text-zinc-500 text-lg text-center mb-12">{intro}</p>
        )}
        <div className="divide-y divide-zinc-200 border-y border-zinc-200 mt-10">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg md:text-xl font-semibold text-zinc-900 marker:hidden">
                <h3 className="text-lg md:text-xl font-semibold">
                  {faq.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl text-red-600 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-zinc-600 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

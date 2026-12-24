import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/privacy-policy",
  fallbackTitle: "Privacy Policy | Birthgiver Film Productions",
  fallbackDescription:
    "How Birthgiver Film Productions collects, uses and protects the details you send through our website forms, and your rights in the UK and India.",
});

const UPDATED = "21 December 2026";
const EMAIL = "bgfp@birthgiverfilmproduction.com";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-white md:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-white/70 leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-neutral-950 px-5 pb-24 pt-32 text-white md:px-10 md:pt-40">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <article className="mx-auto max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
          Last updated {UPDATED}
        </span>
        <h1 className="mt-3 text-4xl font-bold md:text-6xl">Privacy Policy</h1>
        <p className="mt-6 text-lg text-white/70 leading-relaxed">
          This policy explains what personal information BirthGiver Film
          Productions Ltd (&quot;Birthgiver&quot;, &quot;we&quot;) collects
          through this website, why we collect it, and the choices you have. It
          applies to visitors in the UK, India and everywhere else.
        </p>

        <Section title="Who we are">
          <p>
            Birthgiver is a film and video production company working in the UK
            and India. We decide how the information you send us is used, so we
            are responsible for it under UK data protection law (the UK GDPR and
            the Data Protection Act 2018) and, for people in India, the Digital
            Personal Data Protection Act 2023.
          </p>
          <p>
            For any privacy question or request, email{" "}
            <a
              className="text-red-400 underline underline-offset-4"
              href={`mailto:${EMAIL}`}
            >
              {EMAIL}
            </a>
            .
          </p>
        </Section>

        <Section title="What we collect">
          <p>We only collect what you choose to give us:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-white">Contact and quote forms:</strong>{" "}
              your name, email address, phone number, the type of project, your
              message and, on the Contact page, the day, time and time zone you
              would like a call.
            </li>
            <li>
              <strong className="text-white">Newsletter sign-up:</strong> your
              email address.
            </li>
            <li>
              <strong className="text-white">If you message or call us:</strong>{" "}
              whatever you share in that conversation, for example on WhatsApp
              or by email.
            </li>
          </ul>
          <p>
            The website does not use advertising or analytics cookies, and we do
            not ask for payment details on this site.
          </p>
        </Section>

        <Section title="How we use it">
          <ul className="list-disc space-y-2 pl-6">
            <li>
              To reply to your enquiry, arrange the call you asked for and
              prepare a quote.
            </li>
            <li>
              To send our newsletter, if you signed up. You can unsubscribe at
              any time by emailing us.
            </li>
            <li>
              To keep a record of our conversations and any work we agree to do
              together.
            </li>
          </ul>
          <p>
            Our legal basis is your consent when you submit a form, and our
            legitimate interest in replying to people who contact us about work.
            We never sell your information.
          </p>
        </Section>

        <Section title="Who else handles it">
          <p>
            We use a small number of trusted services to run the website and our
            enquiries:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-white">Google</strong> receives and stores
              form submissions for us (Google Apps Script and Google Sheets).
            </li>
            <li>
              <strong className="text-white">Google Maps</strong> shows the map
              on our Contact page. It loads with that page, so Google receives
              your IP address and may set its own cookies.
            </li>
            <li>
              <strong className="text-white">Vercel</strong> hosts this website,
              and its servers process technical information such as your IP
              address so pages can load.
            </li>
            <li>
              <strong className="text-white">Vimeo and YouTube</strong> play our
              project videos. Their players load only when you open a video, and
              they may set their own cookies.
            </li>
            <li>
              <strong className="text-white">WhatsApp</strong> handles any chat
              you start with the WhatsApp button, under WhatsApp&apos;s own
              privacy policy.
            </li>
          </ul>
          <p>
            Some of these companies store data outside the UK and India. Where
            they do, they use the legal safeguards those laws require, such as
            standard contractual clauses.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep enquiries for as long as we need them to reply to you and,
            if we work together, for as long as we must keep business records.
            Newsletter addresses are kept until you unsubscribe. After that we
            delete the information.
          </p>
        </Section>

        <Section title="Your rights">
          <p>You can ask us at any time to:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              tell you what information we hold about you and send you a copy;
            </li>
            <li>correct or update it;</li>
            <li>delete it;</li>
            <li>stop using it, or withdraw the consent you gave.</li>
          </ul>
          <p>
            Email{" "}
            <a
              className="text-red-400 underline underline-offset-4"
              href={`mailto:${EMAIL}`}
            >
              {EMAIL}
            </a>{" "}
            and we will reply within one month. If you are unhappy with our
            answer, you can complain to the UK Information Commissioner&apos;s
            Office (
            <a
              className="text-red-400 underline underline-offset-4"
              href="https://ico.org.uk/make-a-complaint/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ico.org.uk
            </a>
            ) or, in India, to the Data Protection Board of India.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            If we change how we use your information, we will update this page
            and the date at the top.
          </p>
          <p>
            Questions?{" "}
            <Link
              className="text-red-400 underline underline-offset-4"
              href="/contact"
            >
              Contact us
            </Link>
            .
          </p>
        </Section>
      </article>
    </main>
  );
}

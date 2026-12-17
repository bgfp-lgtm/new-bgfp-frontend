/**
 * Open roles on the Careers page. Set here, not in Strapi, so the listing
 * can change without CMS access. Wording follows the job description PDF
 * (BGFP_Business_Development_Executive_Intern_JD.pdf).
 */
export type OpenRole = {
  id: string;
  title: string;
  team: string;
  place: string;
  facts: { label: string; value: string }[];
  summary: string;
  responsibilities: { title: string; text: string }[];
  requirements: string[];
  growth: { title: string; text: string }[];
  applyNote: string;
  email: string;
};

export const internshipIntro = {
  title: "Internship Opportunity",
  description:
    "We're looking for confident, outgoing people who love talking to new businesses. Learn how new business is won in the creative, media and commercial production industry.",
};

export const openRoles: OpenRole[] = [
  {
    id: "bd-executive-intern",
    title: "Business Development Executive Intern",
    team: "Growth Team",
    place: "London, UK",
    facts: [
      { label: "Role type", value: "Full-time internship (unpaid)" },
      { label: "Duration", value: "6 months" },
      { label: "Working days", value: "Monday – Saturday" },
      { label: "Working hours", value: "9:00 AM – 5:00 PM" },
    ],
    summary:
      "We're looking for a driven, resilient and proactive Business Development Executive Intern to join our growth team for six months. This is a hands-on sales and client acquisition role. You'll find prospects, start conversations and build a strong sales pipeline through outreach on several channels.",
    responsibilities: [
      {
        title: "Multi-channel cold outreach",
        text: "Make cold calls and send personalised cold emails every day to marketing heads, brand managers and other decision-makers.",
      },
      {
        title: "In-person prospecting and field visits",
        text: "Visit companies, attend industry networking events and represent the studio in face-to-face meetings to pitch our production and creative work.",
      },
      {
        title: "Lead generation and pipeline management",
        text: "Research and map potential clients in our target industries. Keep accurate records of all outreach and track leads through the sales funnel.",
      },
      {
        title: "Client meetings and pitch coordination",
        text: "Schedule discovery calls and meetings for senior leadership. Help prepare tailored pitch decks and follow up consistently to turn leads into clients.",
      },
      {
        title: "Market intelligence",
        text: "Track industry trends, upcoming brand campaigns and competitor activity to spot new business opportunities early.",
      },
    ],
    requirements: [
      "Strong spoken and written communication, with the confidence to persuade on the phone and in person.",
      "High energy, self-motivation and the resilience to handle rejection in a target-driven outreach role.",
      "A basic understanding of marketing, advertising or film/video production, or a strong eagerness to learn.",
      "Organised and punctual, and comfortable working full days (9:00 AM – 5:00 PM, Monday to Saturday).",
      "Experience in sales, cold calling, campus ambassador roles or client-facing work is a plus but not required.",
    ],
    growth: [
      {
        title: "Training and mentorship",
        text: "An unpaid 6-month internship focused on intensive real-world sales training, mentorship and industry exposure.",
      },
      {
        title: "Performance-based progression",
        text: "Complete the internship and show you can generate qualified leads and business, and you'll be eligible to move into a larger commercial role with performance-based earnings.",
      },
    ],
    applyNote:
      "Email your updated CV with a short note on why you're a strong fit for the role.",
    email: "bgfp@birthgiverfilmproduction.com",
  },
];

import type { SubService } from "@/data/services";

const card = (n: string) => `/services/cards/${n}.jpg`;
const still = (n: string) => `/services/stills/${n}.jpg`;

/** Creative Development & Pre-Production. Copy describes the work only:
 * no invented clients, awards or numbers. */
export const creativeSubs: SubService[] = [
  {
    slug: "concept-development",
    title: "Concept Development",
    short: "Concept Development",
    ctaTopic: "idea",
    summary: "The big idea behind the film, found before anything is booked.",
    heroHeading: "Every great film starts with one clear idea.",
    heroText:
      "We turn a brief into concepts you can see and feel, with treatments, references and a clear reason for the film to exist.",
    intro: [
      "The concept decides most of the result before a camera rolls. We start with your audience and what the film has to achieve, then develop a few distinct routes and present each one with visual references.",
      "Once a route is chosen, we refine it with you until the idea, tone and look are agreed, so the rest of the production has a clear direction.",
    ],
    capabilities: [
      {
        title: "Brief and audience workshop",
        text: "We agree the goal, audience, message and where the film will run.",
      },
      {
        title: "Creative routes",
        text: "Two or three distinct ideas, each with a clear hook.",
      },
      {
        title: "Treatments",
        text: "Written treatments that explain the story, tone and style.",
      },
      {
        title: "Mood boards",
        text: "References for look, colour, casting, locations and music.",
      },
      {
        title: "Campaign thinking",
        text: "Ideas that stretch across a hero film, cut-downs and social.",
      },
      {
        title: "Refinement",
        text: "Rounds of feedback until the chosen idea is right.",
      },
    ],
    deliverables: [
      "Creative routes with references",
      "Written treatment for the chosen idea",
      "Mood board",
      "Outline for scripting",
    ],
    faqs: [
      {
        question: "Can you develop a concept if we already have a script?",
        answer:
          "Yes. We can work from your script and build the visual concept around it, or suggest changes that make it stronger on screen.",
      },
      {
        question: "How many concepts will we see?",
        answer:
          "Usually two or three distinct routes. We'd rather show fewer, well-thought-out ideas than many thin ones.",
      },
    ],
    related: ["creative-direction", "scriptwriting", "storyboarding"],
    image: card("poster-key-art"),
    seoTitle: "Concept Development for Film & Ads | Birthgiver",
    seoDescription:
      "Concept development for commercials, brand films and campaigns: creative routes, treatments and mood boards from Birthgiver in the UK and India.",
  },
  {
    slug: "creative-direction",
    title: "Creative Direction",
    short: "Creative Direction",
    ctaTopic: "next film",
    summary: "One clear vision for the look, tone and style of your film.",
    heroHeading: "A single vision, held from first idea to final frame.",
    heroText:
      "Creative direction that keeps the look, tone and story consistent across every shot, cut and format.",
    intro: [
      "Creative direction is what makes a film feel like it came from one mind. It covers the visual style, the performances, wardrobe, art direction, colour and music, and how they all work together.",
      "Our creative director stays with the project from concept to delivery, so the idea you approved is the one you see on screen.",
    ],
    capabilities: [
      {
        title: "Visual style",
        text: "The look of the film, from framing and movement to colour.",
      },
      {
        title: "Art direction",
        text: "Sets, props and wardrobe that build the world of the film.",
      },
      {
        title: "Tone and performance",
        text: "Guidance for cast so performances match the brand.",
      },
      {
        title: "Brand consistency",
        text: "Every format and version stays true to your brand.",
      },
      {
        title: "Music and sound direction",
        text: "Choosing the music and sound that carry the emotion.",
      },
      {
        title: "Sign-off in post",
        text: "Reviewing the edit, grade and mix against the original vision.",
      },
    ],
    deliverables: [
      "Style guide for the film",
      "Art direction and wardrobe plan",
      "Creative oversight on set",
      "Review of edit, grade and mix",
    ],
    faqs: [
      {
        question:
          "Can you direct the creative for a campaign across several films?",
        answer:
          "Yes. We set the style once and apply it across the hero film, cut-downs, social content and stills so the campaign feels like one piece.",
      },
      {
        question: "Can you work with our brand guidelines?",
        answer:
          "Yes. We build the film's style from your guidelines and show you how they translate to moving image before we shoot.",
      },
    ],
    related: ["concept-development", "storyboarding", "casting"],
    image: card("film-branding"),
    seoTitle: "Creative Direction for Film & Campaigns | Birthgiver",
    seoDescription:
      "Creative direction for films and campaigns: visual style, art direction, performance and brand consistency, from Birthgiver in the UK and India.",
  },
  {
    slug: "scriptwriting",
    title: "Scriptwriting & Screenplay Development",
    short: "Scriptwriting",
    ctaTopic: "script",
    summary: "Scripts that say the right thing in the time you have.",
    heroHeading: "Words written to be seen, not just read.",
    heroText:
      "Scripts for commercials, brand films, corporate films and short films, plus development for longer screenplays.",
    intro: [
      "A good script is written for the screen: what we see does as much work as what is said. We write to the exact length of the film, so every line earns its place.",
      "For short and feature films, we offer development notes, rewrites and polishes to get a screenplay ready for production.",
    ],
    capabilities: [
      {
        title: "Commercial scripts",
        text: "Scripts for 6 to 60-second spots, with alternatives to test.",
      },
      {
        title: "Brand and corporate scripts",
        text: "Clear, human scripts built on your key messages.",
      },
      {
        title: "Voice-over writing",
        text: "Narration written to be spoken naturally.",
      },
      {
        title: "Interview planning",
        text: "Questions and structure for unscripted films.",
      },
      {
        title: "Screenplay development",
        text: "Notes, rewrites and polishes for short and feature films.",
      },
      {
        title: "Localisation",
        text: "Versions adapted for UK and Indian audiences.",
      },
    ],
    deliverables: [
      "Script in screenplay format",
      "Alternative lines and endings",
      "Voice-over script",
      "Interview questions where needed",
    ],
    faqs: [
      {
        question: "How many rounds of script revisions are included?",
        answer:
          "We agree the number of rounds up front, usually two. Most scripts are signed off within that.",
      },
      {
        question: "Do you write scripts in Hindi as well as English?",
        answer:
          "We write in English and can adapt scripts for Hindi-speaking audiences with native writers.",
      },
    ],
    related: ["concept-development", "storyboarding", "production-planning"],
    image: card("script-screenplay"),
    seoTitle: "Scriptwriting for Ads, Brand Films & Shorts | Birthgiver",
    seoDescription:
      "Scriptwriting for commercials, brand and corporate films, voice-overs and short films, plus screenplay development, from Birthgiver.",
  },
  {
    slug: "storyboarding",
    title: "Storyboarding & Shot Planning",
    short: "Storyboarding",
    ctaTopic: "next film",
    summary: "Every shot drawn and planned before the shoot day.",
    heroHeading: "See the film before we shoot it.",
    heroText:
      "Storyboards, shot lists and animatics that show exactly how the film will look and make the shoot fast and efficient.",
    intro: [
      "Storyboards let everyone agree on the film before money is spent on the shoot. They show framing, movement and the order of shots, so there are no surprises on the day.",
      "From the boards we build a shot list and schedule, so the crew knows exactly what to capture and in what order.",
    ],
    capabilities: [
      {
        title: "Storyboards",
        text: "Frame-by-frame drawings of every key shot.",
      },
      {
        title: "Shot lists",
        text: "Every set-up listed with lens, movement and notes.",
      },
      {
        title: "Animatics",
        text: "Boards timed to music or voice-over to test the pace.",
      },
      {
        title: "Camera and movement plans",
        text: "Where the camera goes and how it moves.",
      },
      {
        title: "Shoot scheduling",
        text: "Shots ordered to save time on location and in studio.",
      },
      {
        title: "VFX planning",
        text: "Plates and references planned for effects shots.",
      },
    ],
    deliverables: [
      "Storyboard",
      "Shot list",
      "Animatic on request",
      "Shooting order",
    ],
    faqs: [
      {
        question: "Do we need a storyboard for a short film or commercial?",
        answer:
          "For most commercials, yes. It's the best way to agree the film with everyone and it keeps the shoot efficient. Documentary and interview films use a shot plan instead.",
      },
      {
        question: "What is an animatic?",
        answer:
          "An animatic is the storyboard timed to the voice-over or music, so you can judge the pace of the film before shooting.",
      },
    ],
    related: ["scriptwriting", "production-planning", "location-scouting"],
    image: card("storyboarding"),
    seoTitle: "Storyboarding & Shot Planning for Film | Birthgiver",
    seoDescription:
      "Storyboards, shot lists and animatics for commercials and films, so every shot is planned before the shoot. From Birthgiver, UK and India.",
  },
  {
    slug: "casting",
    title: "Casting & Talent Selection",
    short: "Casting",
    ctaTopic: "casting",
    summary: "The right faces and voices for your story.",
    heroHeading: "Find the faces your audience will believe.",
    heroText:
      "Casting for commercials, brand films and short films: actors, presenters, voice artists and real people, in the UK and India.",
    intro: [
      "The right cast makes a film believable. We cast for the role, the brand and the audience, and we show you the options with self-tapes and auditions before anything is confirmed.",
      "We also handle the practical side: availability, usage rights and contracts, so the talent is cleared for everywhere the film will run.",
    ],
    capabilities: [
      {
        title: "Actor casting",
        text: "Auditions and call-backs for speaking and non-speaking roles.",
      },
      {
        title: "Presenters and hosts",
        text: "Faces who can carry a film or a series.",
      },
      {
        title: "Voice artists",
        text: "Voices for narration, characters and adverts.",
      },
      {
        title: "Real people",
        text: "Customers, staff and members of the public, cast with care.",
      },
      {
        title: "Usage and rights",
        text: "Talent cleared for the media, territories and period you need.",
      },
      {
        title: "UK and India casting",
        text: "Talent in both markets, for one shoot or two.",
      },
    ],
    deliverables: [
      "Casting shortlist with self-tapes",
      "Audition sessions",
      "Talent contracts and usage terms",
      "Call sheets for cast",
    ],
    faqs: [
      {
        question: "Can we see auditions before choosing?",
        answer:
          "Yes. We share self-tapes or recorded auditions and you choose with us.",
      },
      {
        question: "Do you handle usage rights for talent?",
        answer:
          "Yes. We agree usage for the channels, countries and time period the film will run in, so there are no surprises later.",
      },
    ],
    related: ["creative-direction", "location-scouting", "production-planning"],
    image: card("casting-talent"),
    seoTitle: "Casting & Talent for Ads and Films UK & India | Birthgiver",
    seoDescription:
      "Casting for commercials and films in the UK and India: actors, presenters, voice artists and real people, with usage rights handled.",
  },
  {
    slug: "location-scouting",
    title: "Location Scouting",
    short: "Location Scouting",
    ctaTopic: "next shoot",
    summary: "The right places to film, found, checked and permitted.",
    heroHeading: "The right place makes the shot.",
    heroText:
      "Location scouting and permits across the UK and India, with photos, practical checks and a plan for every site.",
    intro: [
      "A great location does half the work of a great shot. We find places that suit the story, then check the practical details: light through the day, sound, access, power, parking and space for the crew.",
      "We handle permissions and filming permits, so the shoot can go ahead without problems on the day.",
    ],
    capabilities: [
      {
        title: "Location search",
        text: "Options that match the script and the look.",
      },
      {
        title: "Recce visits",
        text: "Site visits with the director and camera team.",
      },
      {
        title: "Practical checks",
        text: "Light, sound, access, power, parking and space.",
      },
      {
        title: "Permits and permissions",
        text: "Filming permits and owner agreements.",
      },
      {
        title: "Studio or location advice",
        text: "When to build a set and when to go on location.",
      },
      {
        title: "UK and India",
        text: "Locations in both countries through our two studios.",
      },
    ],
    deliverables: [
      "Location options with photos",
      "Recce notes",
      "Permits and agreements",
      "Location plan for the shoot",
    ],
    faqs: [
      {
        question: "Do you handle filming permits?",
        answer:
          "Yes. We arrange filming permits and permissions from landowners and local authorities as part of pre-production.",
      },
      {
        question: "Can you find locations in India for a UK brand?",
        answer:
          "Yes. With a studio in New Delhi we scout and secure locations in India, and in the UK through our London studio.",
      },
    ],
    related: ["production-planning", "casting", "storyboarding"],
    image: still("location-scouting"),
    seoTitle: "Location Scouting & Film Permits UK & India | Birthgiver",
    seoDescription:
      "Location scouting, recces and filming permits across the UK and India for commercials, brand films and productions.",
  },
  {
    slug: "production-planning",
    title: "Production Planning, Budgeting & Scheduling",
    short: "Production Planning",
    ctaTopic: "next production",
    summary: "Budgets, schedules and logistics that keep the shoot on track.",
    heroHeading: "Planned properly, so the shoot runs smoothly.",
    heroText:
      "Budgets, schedules, crew, equipment and logistics planned in detail, so your film is delivered on time and on budget.",
    intro: [
      "Good planning is invisible on screen but it's why the shoot day works. We build a clear budget, a realistic schedule and a plan for crew, kit, travel and catering.",
      "You get an itemised budget at the start and updates as the project moves, so there are no surprises.",
    ],
    capabilities: [
      {
        title: "Itemised budgets",
        text: "A line-by-line budget you can approve with confidence.",
      },
      {
        title: "Production schedules",
        text: "From pre-production to delivery, with clear milestones.",
      },
      {
        title: "Crew and equipment",
        text: "The right team and kit booked for the job.",
      },
      {
        title: "Logistics",
        text: "Travel, accommodation, transport and catering.",
      },
      {
        title: "Insurance and safety",
        text: "Risk assessments and production insurance.",
      },
      {
        title: "Call sheets",
        text: "Everyone knows where to be and when.",
      },
    ],
    deliverables: [
      "Itemised budget",
      "Production schedule",
      "Risk assessment",
      "Call sheets",
    ],
    faqs: [
      {
        question: "Can you work to a fixed budget?",
        answer:
          "Yes. Tell us the budget and we'll plan the production to fit it, and explain the trade-offs clearly.",
      },
      {
        question:
          "Do you provide production services for other companies' projects?",
        answer:
          "Yes. We can plan and manage productions in the UK and India for agencies and other production companies.",
      },
    ],
    related: ["location-scouting", "casting", "scriptwriting"],
    image: card("budgeting-scheduling"),
    seoTitle: "Production Planning, Budgets & Scheduling | Birthgiver",
    seoDescription:
      "Production planning for film shoots in the UK and India: itemised budgets, schedules, crew, logistics, insurance and call sheets.",
  },
];

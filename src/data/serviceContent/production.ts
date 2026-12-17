import type { SubService } from "@/data/services";

const card = (n: string) => `/services/cards/${n}.jpg`;
const still = (n: string) => `/services/stills/${n}.jpg`;

/** Production Services. Describes the work only: no invented clients,
 * awards, kit lists or numbers. */
export const productionSubs: SubService[] = [
  {
    slug: "film-direction",
    title: "Film Direction",
    short: "Film Direction",
    ctaTopic: "next film",
    summary: "Directors who turn a script into a film people feel.",
    heroHeading: "Direction that brings the story to life.",
    heroText:
      "Directors for commercials, brand films, documentaries, music videos and short films, leading the cast and crew on the day.",
    intro: [
      "The director turns the script and storyboard into performances and pictures. They lead the cast, work with the director of photography on every shot, and make the calls that shape the final film.",
      "We match the director to the project, whether it needs performance, comedy, product detail or a documentary touch.",
    ],
    capabilities: [
      {
        title: "Directing performance",
        text: "Getting natural, believable performances from actors and real people.",
      },
      {
        title: "Visual storytelling",
        text: "Shots planned with the camera team to tell the story clearly.",
      },
      {
        title: "Commercial direction",
        text: "Short-form films that land one idea fast.",
      },
      {
        title: "Documentary direction",
        text: "Interviews and real moments handled with care.",
      },
      {
        title: "On-set leadership",
        text: "Keeping cast and crew focused and the day on schedule.",
      },
      {
        title: "Edit supervision",
        text: "Shaping the cut with the editor after the shoot.",
      },
    ],
    deliverables: [
      "Director's treatment",
      "Direction on shoot days",
      "Director's cut",
    ],
    faqs: [
      {
        question: "Can we be on set during the shoot?",
        answer:
          "Yes. We set up a monitor area so you can watch takes live and give feedback through the producer.",
      },
      {
        question: "Can you provide a director for our own production?",
        answer:
          "Yes. We can provide a director on its own or with a full crew.",
      },
    ],
    related: ["cinematography", "production-crew", "location-filming"],
    image: card("direction-oversight"),
    seoTitle: "Film & Commercial Directors UK & India | Birthgiver",
    seoDescription:
      "Film direction for commercials, brand films, documentaries and music videos in the UK and India, from Birthgiver Film Productions.",
  },
  {
    slug: "cinematography",
    title: "Cinematography, Camera & Lighting",
    short: "Cinematography",
    ctaTopic: "next shoot",
    summary: "Pictures lit and framed to look like cinema.",
    heroHeading: "Every frame lit, framed and moved with intent.",
    heroText:
      "Directors of photography, camera operators and lighting teams with cinema cameras, lenses and lighting for any shoot.",
    intro: [
      "Cinematography is how the film looks: the light, the framing, the lenses and how the camera moves. Our directors of photography plan this with the director long before the shoot.",
      "We bring cinema cameras, lenses, grip and lighting sized to the job, from a small interview set-up to a large studio build.",
    ],
    capabilities: [
      {
        title: "Directors of photography",
        text: "DOPs who design the look of the film with the director.",
      },
      {
        title: "Cinema cameras and lenses",
        text: "Camera packages chosen for the look and the budget.",
      },
      {
        title: "Lighting design",
        text: "Light shaped for mood, product and skin tones.",
      },
      {
        title: "Camera movement",
        text: "Gimbals, sliders, dollies and cranes where the shot needs them.",
      },
      {
        title: "Drone filming",
        text: "Aerial shots with licensed operators where permitted.",
      },
      {
        title: "Multi-camera",
        text: "Several cameras for interviews, events and performances.",
      },
    ],
    deliverables: [
      "Camera and lighting plan",
      "Camera, grip and lighting crew",
      "Original camera files",
      "Stills from the shoot on request",
    ],
    faqs: [
      {
        question: "What cameras do you shoot on?",
        answer:
          "We choose the camera for each project: cinema cameras for commercials and drama, lighter set-ups for documentary and social. We'll explain the choice in the treatment.",
      },
      {
        question: "Do you film with drones?",
        answer:
          "Yes, with licensed operators and the right permissions for each location.",
      },
    ],
    related: ["film-direction", "studio-green-screen", "location-filming"],
    image: card("press-media"),
    seoTitle: "Cinematography, Camera & Lighting Crew | Birthgiver",
    seoDescription:
      "Directors of photography, cinema cameras and lighting for commercials, brand films and documentaries in the UK and India.",
  },
  {
    slug: "production-crew",
    title: "Production Crew",
    short: "Production Crew",
    ctaTopic: "next shoot",
    summary: "Experienced crews, from a small team to a full unit.",
    heroHeading: "The right crew for every size of shoot.",
    heroText:
      "Producers, directors, camera, lighting, sound, art, hair and make-up, and runners, booked and managed for you.",
    intro: [
      "A shoot runs on its crew. We put together the team each project needs, from a lean documentary crew to a full commercial unit, and manage them on the day.",
      "Our producers handle bookings, schedules, call sheets and safety, so you can focus on the creative.",
    ],
    capabilities: [
      {
        title: "Producers",
        text: "One point of contact running the production.",
      },
      {
        title: "Camera and lighting",
        text: "DOPs, operators, focus pullers, gaffers and sparks.",
      },
      {
        title: "Sound recordists",
        text: "Clean dialogue on location and in studio.",
      },
      {
        title: "Art department",
        text: "Set dressing, props and production design.",
      },
      {
        title: "Hair, make-up and wardrobe",
        text: "Talent looking right in every shot.",
      },
      {
        title: "Production support",
        text: "Assistant directors, coordinators and runners.",
      },
    ],
    deliverables: [
      "Crew plan and bookings",
      "Call sheets",
      "Risk assessments",
      "Production management on the day",
    ],
    faqs: [
      {
        question:
          "Can you crew a shoot for an agency or another production company?",
        answer:
          "Yes. We provide crew and production services in the UK and India for agencies and other producers.",
      },
      {
        question: "How big is a typical crew?",
        answer:
          "It depends on the film. An interview might need three people; a commercial can need twenty or more. We'll size the crew to the job and the budget.",
      },
    ],
    related: ["film-direction", "cinematography", "international-production"],
    image: card("cinematography"),
    seoTitle: "Film Production Crew Hire UK & India | Birthgiver",
    seoDescription:
      "Production crews for commercials, brand films and documentaries in the UK and India: producers, camera, lighting, sound, art and make-up.",
  },
  {
    slug: "studio-green-screen",
    title: "Studio & Green Screen Production",
    short: "Studio & Green Screen",
    ctaTopic: "studio shoot",
    summary: "Controlled studio shoots and green screen for VFX.",
    heroHeading: "Build any world in the studio.",
    heroText:
      "Studio shoots and green screen production, planned with post-production so the effects look real.",
    intro: [
      "A studio gives full control of light, sound and time. It's ideal for product films, interviews, presenter pieces and anything that needs visual effects.",
      "For green screen, we plan the shoot with our VFX team, so lighting, camera moves and tracking match the world we'll build in post.",
    ],
    capabilities: [
      {
        title: "Studio booking",
        text: "The right studio for the size and type of shoot.",
      },
      {
        title: "Set building",
        text: "Sets designed and built by our art department.",
      },
      {
        title: "Green screen",
        text: "Clean keys lit to match the final background.",
      },
      {
        title: "VFX supervision",
        text: "Effects planned on set, not fixed afterwards.",
      },
      {
        title: "Product and tabletop",
        text: "Controlled light for products and detail shots.",
      },
      {
        title: "Presenter and interview",
        text: "Simple, repeatable set-ups for series content.",
      },
    ],
    deliverables: [
      "Studio and set plan",
      "VFX plates and references",
      "Original camera files",
    ],
    faqs: [
      {
        question: "When should we choose a studio over a location?",
        answer:
          "When you need control over light and sound, have a lot of shots to get through, or need visual effects. Locations suit stories that need a real place.",
      },
      {
        question: "Do you handle the VFX as well?",
        answer:
          "Yes. Our post-production team does the compositing and effects, so the shoot and the VFX are planned together.",
      },
    ],
    related: ["cinematography", "location-filming", "production-crew"],
    image: card("location-set-design"),
    seoTitle: "Studio & Green Screen Production | Birthgiver",
    seoDescription:
      "Studio shoots and green screen production with VFX supervision, sets and lighting, for commercials and films in the UK and India.",
  },
  {
    slug: "location-filming",
    title: "Location Filming",
    short: "Location Filming",
    ctaTopic: "location shoot",
    summary: "Shoots in real places, handled safely and efficiently.",
    heroHeading: "Real places, filmed beautifully.",
    heroText:
      "Location shoots in homes, offices, factories, streets and landscapes across the UK and India.",
    intro: [
      "Real locations bring texture a set can't match. We plan location shoots around light, weather, access and the people who live and work there.",
      "Our producers handle permits, unit bases, parking and safety, so the day runs smoothly and the location is left as we found it.",
    ],
    capabilities: [
      {
        title: "Interior locations",
        text: "Homes, offices, hotels, shops and factories.",
      },
      {
        title: "Exterior and street",
        text: "Streets, landscapes and public spaces, with permits.",
      },
      {
        title: "Working sites",
        text: "Filming safely around live operations.",
      },
      {
        title: "Weather and light planning",
        text: "Schedules built around the best light and backup days.",
      },
      {
        title: "Unit management",
        text: "Base, parking, power and welfare for the crew.",
      },
      {
        title: "Travel shoots",
        text: "Small crews that travel light for multi-location stories.",
      },
    ],
    deliverables: [
      "Location schedule",
      "Permits and risk assessments",
      "Original camera files",
    ],
    faqs: [
      {
        question: "Do you film outside London and Delhi?",
        answer:
          "Yes. We film across the UK and India and travel further when a project needs it.",
      },
      {
        question: "What happens if the weather is bad?",
        answer:
          "We plan weather cover into the schedule, with backup days or interior alternatives agreed in advance.",
      },
    ],
    related: ["international-production", "cinematography", "film-direction"],
    image: still("location-filming"),
    seoTitle: "Location Filming UK & India | Birthgiver",
    seoDescription:
      "Location filming across the UK and India: interiors, streets, landscapes and working sites, with permits and unit management.",
  },
  {
    slug: "international-production",
    title: "International Production Coordination",
    short: "International Production",
    ctaTopic: "production",
    summary: "Shoots across the UK and India, run as one production.",
    heroHeading: "Two markets, one production team.",
    heroText:
      "With studios in London and New Delhi, we coordinate productions that film in both countries or bring an overseas team to either.",
    intro: [
      "Many brands launch in both the UK and India. We can shoot one campaign in both markets, adapt it for each audience, and manage it all as one production.",
      "We also act as the local production partner for overseas teams filming in the UK or India, handling crew, locations, permits and logistics.",
    ],
    capabilities: [
      {
        title: "UK and India shoots",
        text: "One campaign filmed in both countries.",
      },
      {
        title: "Local production partner",
        text: "Support for overseas teams filming in the UK or India.",
      },
      {
        title: "Local crew and talent",
        text: "Teams and cast who know each market.",
      },
      {
        title: "Permits and logistics",
        text: "Filming permissions, travel and equipment.",
      },
      {
        title: "Market versions",
        text: "Edits, languages and subtitles for each audience.",
      },
      {
        title: "Remote viewing",
        text: "Clients watch the shoot live from anywhere.",
      },
    ],
    deliverables: [
      "Production plan for each country",
      "Local crew and locations",
      "Versions for each market",
    ],
    faqs: [
      {
        question: "Can you shoot one campaign in both the UK and India?",
        answer:
          "Yes. We plan it as one production with a team in each country, so the look and message stay consistent.",
      },
      {
        question: "Can you support a production team coming from abroad?",
        answer:
          "Yes. We provide local crew, locations, permits and logistics in the UK and India.",
      },
    ],
    related: ["location-filming", "production-crew", "film-direction"],
    image: still("international-production"),
    seoTitle: "UK & India Production Coordination | Birthgiver",
    seoDescription:
      "International production coordination across the UK and India: shoots in both markets, local crew, permits and market versions.",
  },
];

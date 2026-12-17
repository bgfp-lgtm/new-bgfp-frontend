import type { ProcessStep, SubService } from "@/data/services";

const card = (n: string) => `/services/cards/${n}.jpg`;
const still = (n: string) => `/services/stills/${n}.jpg`;

export const postProcess: ProcessStep[] = [
  {
    title: "Brief and footage",
    text: "We agree the goal, formats and deadlines, and organise the footage.",
  },
  {
    title: "Assembly",
    text: "A first cut that gets the story and structure right.",
  },
  {
    title: "Fine cut",
    text: "Pace, performance and detail refined with your feedback.",
  },
  {
    title: "Picture finishing",
    text: "Colour grading, visual effects and graphics.",
  },
  {
    title: "Sound finishing",
    text: "Sound design, music and the final mix.",
  },
  {
    title: "Review",
    text: "You review the finished film and we make final changes.",
  },
  {
    title: "Delivery",
    text: "Masters and versions for every platform, with subtitles.",
  },
];

/** Post-Production & VFX. Describes the work only: no invented clients,
 * awards, software claims or numbers. */
export const postSubs: SubService[] = [
  {
    slug: "editing",
    title: "Video & Film Editing",
    short: "Editing",
    ctaTopic: "edit",
    summary: "The cut that turns footage into a story.",
    heroHeading: "Where the footage becomes the film.",
    heroText:
      "Editing for commercials, brand films, documentaries, social content and long-form films, from first assembly to picture lock.",
    intro: [
      "Editing is where a film finds its rhythm. Our editors build the story from the footage, shape the pace and choose the moments that make people feel something.",
      "We edit footage we've shot and footage you bring to us, and we cut every version you need, from a full-length film to six-second social edits.",
    ],
    capabilities: [
      {
        title: "Commercial editing",
        text: "Tight cuts that land the message in seconds.",
      },
      {
        title: "Long-form editing",
        text: "Documentaries, short and feature films.",
      },
      {
        title: "Interview editing",
        text: "Clear stories built from real people's words.",
      },
      {
        title: "Social cut-downs",
        text: "Vertical, square and short versions of the hero film.",
      },
      {
        title: "Editing your footage",
        text: "We can cut material shot by you or another team.",
      },
      {
        title: "Online review",
        text: "Comment on cuts in your browser, frame by frame.",
      },
    ],
    deliverables: [
      "Rough and fine cuts",
      "Picture-locked edit",
      "Cut-downs for social",
      "Project files on request",
    ],
    faqs: [
      {
        question: "Can you edit footage we've already shot?",
        answer:
          "Yes. Send us the footage and a brief and we'll cut it, or advise on what extra material would make the film stronger.",
      },
      {
        question: "How many rounds of edit changes are included?",
        answer:
          "We agree rounds up front, usually two on the rough cut and one on the fine cut.",
      },
    ],
    related: ["colour-grading", "sound-design", "motion-graphics"],
    image: card("color-sound"),
    seoTitle: "Video & Film Editing Services UK & India | Birthgiver",
    seoDescription:
      "Video and film editing for commercials, brand films, documentaries and social content, from first assembly to picture lock.",
  },
  {
    slug: "colour-grading",
    title: "Colour Correction & Cinematic Grading",
    short: "Colour Grading",
    ctaTopic: "grade",
    summary: "Colour that sets the mood and makes every shot match.",
    heroHeading: "Colour that makes it feel like cinema.",
    heroText:
      "Colour correction to make every shot match, and creative grading to give your film its look.",
    intro: [
      "Colour correction fixes and balances the footage so shots cut together. Colour grading gives the film its mood: warm or cold, gritty or polished.",
      "We grade to match your brand and the story, and deliver versions for cinema, broadcast and online.",
    ],
    capabilities: [
      {
        title: "Colour correction",
        text: "Exposure, white balance and skin tones made consistent.",
      },
      {
        title: "Creative grading",
        text: "A distinctive look designed for the film.",
      },
      {
        title: "Shot matching",
        text: "Different cameras and locations made to feel like one.",
      },
      {
        title: "Product colour accuracy",
        text: "Brand and product colours kept true.",
      },
      {
        title: "Look development",
        text: "Test grades before the shoot to guide the camera team.",
      },
      {
        title: "HDR and SDR",
        text: "Masters graded for the screens they'll be watched on.",
      },
    ],
    deliverables: [
      "Graded master",
      "Look references",
      "Versions for broadcast and online",
    ],
    faqs: [
      {
        question:
          "What's the difference between colour correction and grading?",
        answer:
          "Correction makes footage accurate and consistent. Grading gives it a creative look and mood. Most films need both.",
      },
      {
        question: "Can you grade footage shot by another team?",
        answer:
          "Yes. We grade footage from any professional camera, as long as we have the original files.",
      },
    ],
    related: ["editing", "visual-effects", "subtitles-delivery"],
    image: still("colour-grading"),
    seoTitle: "Colour Correction & Colour Grading Services | Birthgiver",
    seoDescription:
      "Colour correction and cinematic colour grading for commercials, brand films and documentaries, with masters for broadcast and online.",
  },
  {
    slug: "sound-design",
    title: "Sound Design & Audio Mixing",
    short: "Sound Design",
    ctaTopic: "sound",
    summary: "Sound that makes the picture feel real.",
    heroHeading: "Half of what you see is what you hear.",
    heroText:
      "Sound design, dialogue editing, music and the final mix, for every screen your film will play on.",
    intro: [
      "Sound carries emotion. We clean the dialogue, build the sound world with effects and atmospheres, place the music and balance it all in the final mix.",
      "We deliver mixes for broadcast, cinema and online, meeting the loudness standards each one requires.",
    ],
    capabilities: [
      {
        title: "Dialogue editing",
        text: "Clean, clear speech with background noise removed.",
      },
      {
        title: "Sound design",
        text: "Effects and atmospheres that build the world.",
      },
      {
        title: "Music",
        text: "Licensed tracks or original music to suit the film.",
      },
      {
        title: "Voice-over recording",
        text: "Recording and directing voice artists.",
      },
      {
        title: "Final mix",
        text: "Dialogue, music and effects balanced together.",
      },
      {
        title: "Loudness standards",
        text: "Mixes that meet broadcast and platform requirements.",
      },
    ],
    deliverables: [
      "Final stereo mix",
      "Broadcast-compliant mix",
      "Music and effects stems",
    ],
    faqs: [
      {
        question: "Do you provide music for films?",
        answer:
          "Yes. We license tracks from music libraries or commission original music, and we clear the rights for where the film will run.",
      },
      {
        question: "Can you record voice-overs?",
        answer: "Yes. We cast and record voice artists and direct the session.",
      },
    ],
    related: ["editing", "subtitles-delivery", "colour-grading"],
    image: card("pr-influencer"),
    seoTitle: "Sound Design & Audio Mixing for Film | Birthgiver",
    seoDescription:
      "Sound design, dialogue editing, music, voice-over and final mixing for commercials, brand films and documentaries.",
  },
  {
    slug: "visual-effects",
    title: "Visual Effects",
    short: "Visual Effects",
    ctaTopic: "VFX shots",
    summary: "Effects that make the impossible look real.",
    heroHeading: "Make the impossible look real.",
    heroText:
      "Compositing, green screen, clean-up and CGI, planned with the shoot so the effects sit naturally in the film.",
    intro: [
      "Good visual effects go unnoticed. They remove what shouldn't be there, add what couldn't be filmed, and place people and products into new worlds.",
      "We plan effects before the shoot, so the footage is captured the right way and the result looks real.",
    ],
    capabilities: [
      {
        title: "Compositing",
        text: "Layers of footage and CGI combined into one shot.",
      },
      {
        title: "Green screen keying",
        text: "Clean keys and believable backgrounds.",
      },
      {
        title: "Clean-up",
        text: "Removing rigs, logos, wires and blemishes.",
      },
      {
        title: "Set extension",
        text: "Bigger locations built around what was filmed.",
      },
      {
        title: "CGI elements",
        text: "3D objects, products and environments.",
      },
      {
        title: "On-set supervision",
        text: "Effects planned on the shoot day.",
      },
    ],
    deliverables: [
      "VFX shots in the final film",
      "Before and after breakdowns on request",
    ],
    faqs: [
      {
        question: "Do we need to plan visual effects before the shoot?",
        answer:
          "Ideally, yes. Planning effects first means the footage is shot the right way, which saves time and money in post.",
      },
      {
        question: "Can you remove things from footage we already have?",
        answer:
          "Often, yes. Send us the shots and we'll tell you what's possible.",
      },
    ],
    related: ["motion-graphics", "animation", "colour-grading"],
    image: card("post-production-vfx"),
    seoTitle: "VFX & Compositing Services UK & India | Birthgiver",
    seoDescription:
      "Visual effects for commercials and films: compositing, green screen, clean-up, set extensions and CGI, from Birthgiver.",
  },
  {
    slug: "motion-graphics",
    title: "Motion Graphics",
    short: "Motion Graphics",
    ctaTopic: "graphics",
    summary: "Text, data and brands brought to life in motion.",
    heroHeading: "Design that moves.",
    heroText:
      "Animated titles, logos, infographics and graphics packages for films, ads and social content.",
    intro: [
      "Motion graphics explain what footage alone can't: numbers, processes, features and ideas. They also give your films a consistent branded look.",
      "We design in your brand style and deliver graphics that work in every format, from widescreen to vertical.",
    ],
    capabilities: [
      {
        title: "Titles and lower thirds",
        text: "Names, captions and titles in your brand style.",
      },
      {
        title: "Logo animation",
        text: "Your logo in motion for openings and endings.",
      },
      {
        title: "Infographics",
        text: "Data and processes made easy to follow.",
      },
      {
        title: "Explainer graphics",
        text: "Products and services explained in motion.",
      },
      {
        title: "Social graphics",
        text: "Animated text and stickers for social video.",
      },
      {
        title: "Graphics packages",
        text: "Reusable templates for a series of films.",
      },
    ],
    deliverables: [
      "Style frames",
      "Animated graphics in the film",
      "Templates on request",
    ],
    faqs: [
      {
        question: "Can you animate our existing logo?",
        answer:
          "Yes. Send us the logo files and we'll animate it in a way that suits your brand.",
      },
      {
        question: "Can you make a film entirely from motion graphics?",
        answer:
          "Yes. Explainers and social films can be made fully in motion graphics without any filming.",
      },
    ],
    related: ["animation", "visual-effects", "editing"],
    image: still("motion-graphics"),
    seoTitle: "Motion Graphics Design & Animation | Birthgiver",
    seoDescription:
      "Motion graphics for films, ads and social: titles, logo animation, infographics and explainer graphics in your brand style.",
  },
  {
    slug: "animation",
    title: "Animation",
    short: "Animation",
    ctaTopic: "animation",
    summary: "2D and 3D animation for brands and stories.",
    heroHeading: "Stories with no limits.",
    heroText:
      "2D and 3D animation for explainers, characters, product visuals and brand stories.",
    intro: [
      "Animation can show anything: how a product works inside, a character with a story, or a world that doesn't exist. It's ideal for explaining complex ideas simply.",
      "We take animation from script and design through to the final render, with sound and music.",
    ],
    capabilities: [
      {
        title: "3D animation",
        text: "Characters, products and environments in 3D.",
      },
      {
        title: "2D animation",
        text: "Illustrated stories and explainers.",
      },
      {
        title: "Character animation",
        text: "Characters designed and brought to life.",
      },
      {
        title: "Product visualisation",
        text: "Products shown in detail, inside and out.",
      },
      {
        title: "Explainer films",
        text: "Complex ideas made simple.",
      },
      {
        title: "Animation with live action",
        text: "Animated elements combined with filmed footage.",
      },
    ],
    deliverables: [
      "Script and storyboard",
      "Style frames and character designs",
      "Final animated film with sound",
    ],
    faqs: [
      {
        question: "How long does an animated film take?",
        answer:
          "It depends on length, style and detail. We'll give you a schedule once we agree the script and style.",
      },
      {
        question: "Is animation more expensive than live action?",
        answer:
          "Not always. It depends on the style. We'll explain the options for your budget.",
      },
    ],
    related: ["motion-graphics", "visual-effects", "sound-design"],
    image: still("animation"),
    seoTitle: "2D & 3D Animation Studio UK & India | Birthgiver",
    seoDescription:
      "2D and 3D animation for explainers, characters, product visualisation and brand stories, from Birthgiver in the UK and India.",
  },
  {
    slug: "subtitles-delivery",
    title: "Subtitles & Final Delivery",
    short: "Subtitles & Delivery",
    ctaTopic: "delivery",
    summary: "Every version, format and language, ready to publish.",
    heroHeading: "Ready for every screen.",
    heroText:
      "Subtitles, captions, language versions and final masters for broadcast, cinema, social and web.",
    intro: [
      "The last step decides how the film reaches people. We create subtitles and captions, versions in other languages, and masters in every format and size you need.",
      "Every file is checked before delivery, so it plays correctly wherever it's published.",
    ],
    capabilities: [
      {
        title: "Subtitles and captions",
        text: "Accurate, well-timed subtitles in open or closed format.",
      },
      {
        title: "Language versions",
        text: "Translated subtitles and voice-overs.",
      },
      {
        title: "Platform formats",
        text: "Widescreen, square and vertical versions.",
      },
      {
        title: "Broadcast masters",
        text: "Files that meet broadcaster specifications.",
      },
      {
        title: "Quality checks",
        text: "Every file checked before it leaves us.",
      },
      {
        title: "Archiving",
        text: "Project files stored for future versions.",
      },
    ],
    deliverables: [
      "Subtitle files",
      "Masters for each platform",
      "Language versions",
    ],
    faqs: [
      {
        question: "Do you add subtitles to films for social media?",
        answer:
          "Yes. Most social video is watched without sound, so we add burned-in captions styled for each platform.",
      },
      {
        question: "Can you deliver in Hindi and English?",
        answer:
          "Yes. We create subtitles and versions in English and Hindi, and in other languages on request.",
      },
    ],
    related: ["editing", "sound-design", "colour-grading"],
    image: still("subtitles-delivery"),
    seoTitle: "Subtitles, Captions & Video Delivery | Birthgiver",
    seoDescription:
      "Subtitles, captions, language versions and final masters for broadcast, cinema, social and web, from Birthgiver.",
  },
];

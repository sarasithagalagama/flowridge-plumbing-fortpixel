import { JournalArticle } from "@/types";

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "jrn-1",
    slug: "recognizing-when-your-plumbing-needs-professional-attention",
    title: "Recognizing When Your Plumbing Needs Professional Attention",
    category: "Diagnostics",
    readingTime: "4 min read",
    publishedLabel: "Home Care Guide",
    excerpt:
      "Subtle changes in water pressure, drain speed, or wall moisture often appear weeks before a visible failure. Here is what to watch for.",
    coverImage: "/images/journal/recognizing-plumbing-issues.jpg",
    coverAlt: "Close-up of a clean residential copper pipe joint and pressure gauge",
    sections: [
      {
        heading: "Changes in Water Pressure or Temperature",
        paragraphs: [
          "A gradual drop in flow across multiple fixtures can point to a partially closed valve, sediment in aerators, or a pressure-reducing issue.",
          "If hot water fluctuates unexpectedly, an inspection of the water heater valves and mixing components helps clarify whether a simple adjustment or part replacement is needed.",
        ],
      },
      {
        heading: "Persistent Slow Drains and Gurgling",
        paragraphs: [
          "An isolated slow sink is often a local trap build-up. When multiple drains gurgle together, the restriction may sit further along the branch line.",
          "Avoid pouring harsh chemical cleaners into older traps; mechanical clearing is gentler on seals and pipework.",
        ],
      },
      {
        heading: "When to Call a Qualified Professional",
        paragraphs: [
          "Any sign of active dampness behind cabinetry, unexplained meter movement, or issues involving gas or electrical water-heating equipment should be assessed by a qualified local professional.",
        ],
      },
    ],
    relatedServiceSlugs: ["leak-detection-repair", "residential-inspection", "drain-cleaning"],
  },
  {
    id: "jrn-2",
    slug: "preparing-for-a-plumbing-service-visit",
    title: "Preparing for a Plumbing Service Visit",
    category: "Service Guide",
    readingTime: "3 min read",
    publishedLabel: "Homeowner Tips",
    excerpt:
      "A few simple steps before a technician arrives help keep your appointment smooth, tidy, and focused on solving the issue.",
    coverImage: "/images/journal/preparing-for-visit.jpg",
    coverAlt: "Plumbing technician arriving at a modern residential doorway with a clean toolbox",
    sections: [
      {
        heading: "Clear Access Around Fixtures",
        paragraphs: [
          "Clearing cleaning supplies or storage bins from under the kitchen or bathroom sink gives the technician immediate access to shut-off valves and traps.",
        ],
      },
      {
        heading: "Note When the Issue Occurs",
        paragraphs: [
          "Jotting down whether a drip happens constantly or only when a specific appliance runs helps narrow down the diagnostic process.",
        ],
      },
      {
        heading: "Know Your Main Shut-Off Location",
        paragraphs: [
          "Even if the technician will isolate the local valve, knowing where your home's main water shut-off is located is always good practice.",
        ],
      },
    ],
    relatedServiceSlugs: ["general-plumbing", "preventive-maintenance"],
  },
  {
    id: "jrn-3",
    slug: "choosing-bathroom-fixtures-for-your-home",
    title: "Choosing Bathroom Fixtures for Your Home",
    category: "Installations",
    readingTime: "5 min read",
    publishedLabel: "Design & Function",
    excerpt:
      "Balancing finish durability, valve quality, and existing pipe spacing when selecting new taps, mixers, and basins.",
    coverImage: "/images/journal/choosing-bathroom-fixtures.jpg",
    coverAlt: "Modern white ceramic bathroom basin with brushed chrome mixer tap",
    sections: [
      {
        heading: "Match New Fixtures to Existing Connections",
        paragraphs: [
          "Before purchasing a new basin mixer or shower set, check whether your current setup uses single-hole or widespread deck mounting, and confirm wall-valve depth.",
        ],
      },
      {
        heading: "Prioritize Ceramic Disc Cartridges",
        paragraphs: [
          "Modern quarter-turn ceramic disc cartridges resist wear better than older rubber washers and provide smoother temperature control.",
        ],
      },
      {
        heading: "Consider Easy-Clean Finishes",
        paragraphs: [
          "Polished chrome and brushed nickel remain practical choices for busy family bathrooms because they resist water-spotting and pair cleanly with most tilework.",
        ],
      },
    ],
    relatedServiceSlugs: ["bathroom-fixtures", "kitchen-plumbing", "general-plumbing"],
  },
  {
    id: "jrn-4",
    slug: "understanding-preventive-plumbing-maintenance",
    title: "Understanding Preventive Plumbing Maintenance",
    category: "Maintenance",
    readingTime: "4 min read",
    publishedLabel: "Seasonal Care",
    excerpt:
      "Routine valve checks, hose inspections, and drain care help prevent unexpected disruptions and extend fixture life.",
    coverImage: "/images/journal/preventive-maintenance-guide.jpg",
    coverAlt: "Clean modern utility room with neatly arranged copper pipes and shut-off valves",
    sections: [
      {
        heading: "Exercise Shut-Off Valves Annually",
        paragraphs: [
          "Under-sink and main isolation valves can stiffen if left untouched for years. Checking that they turn smoothly ensures they work when you need them.",
        ],
      },
      {
        heading: "Inspect Flexible Braided Hoses",
        paragraphs: [
          "Supply hoses behind toilets, basins, and washing machines should be free of kinks, rust, or bulging.",
        ],
      },
      {
        heading: "Keep Maintenance Safe and Practical",
        paragraphs: [
          "Visual checks are helpful for homeowners, while pressure testing, water heater relief valves, and pipework repairs should be left to a qualified technician.",
        ],
      },
    ],
    relatedServiceSlugs: ["preventive-maintenance", "water-heater-inspection", "residential-inspection"],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}

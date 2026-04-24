export interface SiteConfig {
  language: string
  title: string
  description: string
  brandName: string
}

export interface HeroConfig {
  titleText: string
  subtitleLines: string[]
  ctaLabel: string
  roomLabel: string
  /** Path from public/, e.g. "/images/hero.jpg". Empty → black background. */
  fluidImagePath: string
}

export interface WorkItem {
  id: string
  title: string
  type: string
  status: string
  metrics: string
  /** Path from public/, e.g. "/images/work-1.jpg". MUST be a topic-relevant image (generated via generate_image, or a downloaded relevant asset). Do NOT point this at placeholder services like picsum.photos, unsplash random, or lorem.space. */
  image: string
  artist: string
  location: string
  medium: string
  article: string
}

export interface GalleryConfig {
  eyebrowLabel: string
  titleLines: string[]
  stats: { label: string; value: string }[]
  sideLabel: string
  works: WorkItem[]
}

export interface InstantConfig {
  /** 3 text lines animated in sequence. Index 0 big serif, 1 assembly, 2 caption. */
  textLines: [string, string, string] | string[]
  /** Path from public/, e.g. "/videos/ambient.mp4". Empty → black background. */
  videoPath: string
  roomLabel: string
}

export interface NavLink {
  label: string
  href?: string
}

export interface FooterConfig {
  brandText: string
  taglineLines: string[]
  navigationHeading: string
  navigationLinks: NavLink[]
  contactHeading: string
  contactLinks: NavLink[]
  copyright: string
  creditText: string
}

export interface WorkDetailConfig {
  backLabel: string
  artistLabel: string
  locationLabel: string
  mediumLabel: string
  backToGalleryLabel: string
  metaRoomSuffix: string
  footerNote: string
  notFoundTitle: string
  notFoundLink: string
}

export const siteConfig: SiteConfig = {
  language: "en",
  title: "Liquit Paint Gallery",
  description: "A contemporary art exhibition showcasing 16 masterworks spanning abstract expressionism, landscapes, still life, and geometric compositions.",
  brandName: "Liquit Paint",
}

export const heroConfig: HeroConfig = {
  titleText: "Liquid Art",
  subtitleLines: [
    "An immersive exhibition exploring the boundaries between traditional oil painting and digital perception.",
    "Sixteen masterworks suspended in a space where pigment meets light.",
    "Each canvas tells a story of transformation — from chaos to order, from darkness to dawn.",
  ],
  ctaLabel: "Enter Gallery",
  roomLabel: "Room 01 // Fluid Perception",
  fluidImagePath: "/images/hero-painting.jpg",
}

export const galleryConfig: GalleryConfig = {
  eyebrowLabel: "ROOM 02 // GALLERY",
  titleLines: ["Selected", "Works"],
  stats: [
    { label: "EXHIBITION", value: "Spring 2026" },
    { label: "ARTWORKS", value: "16 PIECES" },
    { label: "MEDIUM", value: "OIL & ACRYLIC" },
    { label: "DURATION", value: "THROUGH JUNE" },
  ],
  sideLabel: "STUDIO::ROOM_02",
  works: [
    {
      id: "NO-001",
      title: "ETHEREAL_DREAMS",
      type: "surrealist-study",
      status: "ON VIEW",
      metrics: "2024",
      image: "/images/work-1.jpg",
      artist: "Elena Voss",
      location: "Berlin",
      medium: "Oil on canvas, 120 × 160 cm",
      article: "Ethereal Dreams emerged from Voss's year-long exploration of liminal spaces — those half-remembered moments between waking and sleep. The floating geometric forms suspended among pastel clouds represent the architecture of the subconscious mind.",
    },
    {
      id: "NO-002",
      title: "URBAN_RHYTHM",
      type: "cityscape",
      status: "ON VIEW",
      metrics: "2023",
      image: "/images/work-2.jpg",
      artist: "Marcus Chen",
      location: "Shanghai",
      medium: "Oil on canvas, 140 × 180 cm",
      article: "Chen captures the pulse of metropolitan life through bold impasto strokes and dramatic chiaroscuro. Urban Rhythm depicts a rain-soaked boulevard at midnight, where neon reflections transform ordinary streets into rivers of liquid color.",
    },
    {
      id: "NO-003",
      title: "OCEANIC_DEPTHS",
      type: "seascape",
      status: "ON VIEW",
      metrics: "2025",
      image: "/images/work-3.jpg",
      artist: "Sofia Marin",
      location: "Lisbon",
      medium: "Oil on canvas, 130 × 170 cm",
      article: "Marin's Oceanic Depths invites viewers to descend into an underwater world where light behaves differently. The thick layers of turquoise and navy create a tactile surface that seems to ripple with actual movement.",
    },
    {
      id: "NO-004",
      title: "FRAGMENTED_TIME",
      type: "cubist-study",
      status: "ARCHIVED",
      metrics: "2022",
      image: "/images/work-4.jpg",
      artist: "David Kowalski",
      location: "Warsaw",
      medium: "Oil on canvas, 110 × 140 cm",
      article: "Kowalski deconstructs the classical clock face into angular planes and fractured perspectives. Fragmented Time asks whether time is linear or merely a human construct — the three figures holding the mechanism suggest our collective grip on temporality.",
    },
    {
      id: "NO-005",
      title: "SILENT_GARDEN",
      type: "still-life",
      status: "ON VIEW",
      metrics: "2024",
      image: "/images/work-5.jpg",
      artist: "Amara Okafor",
      location: "London",
      medium: "Oil on canvas, 90 × 120 cm",
      article: "Okafor's Silent Garden breathes new life into the Dutch masters tradition. Oversized peonies bloom against a void-like darkness, their petals rendered with such precision that viewers can almost sense their fragrance.",
    },
    {
      id: "NO-006",
      title: "NIGHT_WALKER",
      type: "figurative",
      status: "ON VIEW",
      metrics: "2025",
      image: "/images/work-6.jpg",
      artist: "Jonas Eriksen",
      location: "Oslo",
      medium: "Oil on canvas, 100 × 150 cm",
      article: "A solitary figure moves through blue-black mist toward an uncertain destination. Eriksen's Night Walker speaks to universal themes of isolation and perseverance — the crescent moon offers just enough light to continue forward.",
    },
    {
      id: "NO-007",
      title: "GEOMETRIC_SOUL",
      type: "abstract",
      status: "ON VIEW",
      metrics: "2023",
      image: "/images/work-7.jpg",
      artist: "Yuki Tanaka",
      location: "Tokyo",
      medium: "Acrylic on canvas, 100 × 120 cm",
      article: "Tanaka draws from Bauhaus principles to create a harmonious dialogue between circles and triangles. The warm terracotta and sage palette evokes both earth and growth — a geometric meditation on balance.",
    },
    {
      id: "NO-008",
      title: "MORNING_MIST",
      type: "landscape",
      status: "ON VIEW",
      metrics: "2024",
      image: "/images/work-8.jpg",
      artist: "Clara Bergström",
      location: "Stockholm",
      medium: "Oil on canvas, 110 × 160 cm",
      article: "Bergström captures that fleeting moment when dawn breaks over Nordic hills. The lavender mist and pale gold light create an atmosphere of profound peace — a visual poem about beginnings.",
    },
    {
      id: "NO-009",
      title: "INNER_STORM",
      type: "expressionist",
      status: "ROTATING",
      metrics: "2025",
      image: "/images/work-9.jpg",
      artist: "Rafael Morales",
      location: "Madrid",
      medium: "Oil on canvas, 180 × 220 cm",
      article: "Morales channels raw emotion onto canvas with explosive force. Inner Storm is not merely a painting but an event — the thick impasto catches light differently throughout the day, making the work perpetually alive.",
    },
    {
      id: "NO-010",
      title: "GOLDEN_HARVEST",
      type: "still-life",
      status: "ON VIEW",
      metrics: "2023",
      image: "/images/work-10.jpg",
      artist: "Ingrid Dahl",
      location: "Copenhagen",
      medium: "Oil on canvas, 80 × 110 cm",
      article: "Dahl's homage to Flemish still life tradition overflows with autumn abundance. The ceramic bowl brimming with fruit and wheat sheaves against a dark ground speaks to cycles of growth and gratitude.",
    },
    {
      id: "NO-011",
      title: "WINTER_SILENCE",
      type: "landscape",
      status: "ON VIEW",
      metrics: "2024",
      image: "/images/work-11.jpg",
      artist: "Alexei Volkov",
      location: "St. Petersburg",
      medium: "Oil on canvas, 120 × 170 cm",
      article: "Volkov transforms a simple snow scene into something magical. The warm amber light from cottage windows against the cool blue twilight creates an emotional warmth that defies the depicted temperature.",
    },
    {
      id: "NO-012",
      title: "CHAOS_THEORY",
      type: "abstract",
      status: "ON VIEW",
      metrics: "2025",
      image: "/images/work-12.jpg",
      artist: "Priya Sharma",
      location: "Mumbai",
      medium: "Mixed media, 150 × 190 cm",
      article: "Sharma finds beauty in mathematical chaos. The spiraling vortex of purple and blue, traced with golden spirals, visualizes the butterfly effect — how tiny changes create magnificent, unpredictable patterns.",
    },
    {
      id: "NO-013",
      title: "SUNSET_EMBERS",
      type: "landscape",
      status: "LOAN",
      metrics: "2022",
      image: "/images/work-13.jpg",
      artist: "Tomáš Novák",
      location: "Prague",
      medium: "Oil on canvas, 100 × 140 cm",
      article: "Novák captures the final moments of daylight when the horizon burns. Sunset Embers is painted with such intensity that the canvas itself seems to glow — a permanent sunset frozen in pigment.",
    },
    {
      id: "NO-014",
      title: "REFLECTIVE_POOL",
      type: "zen-study",
      status: "ON VIEW",
      metrics: "2024",
      image: "/images/work-14.jpg",
      artist: "Mei Lin",
      location: "Hangzhou",
      medium: "Oil on canvas, 90 × 130 cm",
      article: "Lin's meditative composition draws from classical Chinese garden aesthetics. Cherry blossoms reflected in still water create a perfect symmetry that invites contemplation — the reflection becomes as real as the tree.",
    },
    {
      id: "NO-015",
      title: "BROKEN_SYMMETRY",
      type: "conceptual",
      status: "ON VIEW",
      metrics: "2025",
      image: "/images/work-15.jpg",
      artist: "Klaus Weber",
      location: "Vienna",
      medium: "Acrylic on canvas, 130 × 130 cm",
      article: "Weber explores the boundary between order and chaos. The left side's rigid geometry dissolves into explosive organic forms on the right, connected by a single crimson thread — suggesting that structure and freedom are inseparable.",
    },
    {
      id: "NO-016",
      title: "EMERALD_FOREST",
      type: "landscape",
      status: "ON VIEW",
      metrics: "2023",
      image: "/images/work-16.jpg",
      artist: "Fiona O'Brien",
      location: "Dublin",
      medium: "Oil on canvas, 140 × 180 cm",
      article: "O'Brien's enchanted woodland glows with an otherworldly green light. The ancient trees form a natural cathedral, their moss-covered trunks rendered with thick, tactile brushwork that invites the viewer to reach out and touch.",
    },
  ],
}

export const instantConfig: InstantConfig = {
  textLines: ["CAPTURE", "the moment before it vanishes", "Every stroke holds a breath of infinity"],
  videoPath: "/videos/ambient.mp4",
  roomLabel: "Room 03 // The Instant",
}

export const footerConfig: FooterConfig = {
  brandText: "Liquit Paint",
  taglineLines: ["CONTEMPORARY", "ART EXHIBITION", "SINCE 2026"],
  navigationHeading: "NAVIGATION",
  navigationLinks: [
    { label: "The Exhibition", href: "#hero" },
    { label: "Selected Works", href: "#gallery" },
    { label: "The Instant", href: "#instant" },
  ],
  contactHeading: "CONTACT",
  contactLinks: [
    { label: "hello@liquitpaint.gallery", href: "mailto:hello@liquitpaint.gallery" },
    { label: "Instagram", href: "#" },
  ],
  copyright: "© 2026 LIQUIT PAINT GALLERY",
  creditText: "BUILT WITH LIGHT AND GESTURE",
}

export const workDetailConfig: WorkDetailConfig = {
  backLabel: "← BACK",
  artistLabel: "Artist",
  locationLabel: "Location",
  mediumLabel: "Medium",
  backToGalleryLabel: "← Back to gallery",
  metaRoomSuffix: "ROOM 02",
  footerNote: "Liquit Paint · Room 02",
  notFoundTitle: "404 · Work not found",
  notFoundLink: "← BACK TO GALLERY",
}

// Helper map for WorkDetail lookups
export const worksById: Record<string, WorkItem> = Object.fromEntries(
  galleryConfig.works.map((w) => [w.id.toLowerCase(), w]),
)

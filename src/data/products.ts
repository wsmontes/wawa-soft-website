export const feedmine = {
  name: "Feedmine",
  summary:
    "A source-first reader for news, podcasts, video, and independent publishing — no accounts, no ads.",
  description:
    "A native iOS reader that turns RSS, Atom, JSON Feed, podcasts, and YouTube channels into a calm, source-first feed. It ships with a curated catalog of 34,243 sources across 101 countries, local search, circadian theming, bookmarks, collections, and exportable OPML.",
  github: "https://github.com/wsmontes/feedmine",
  feedsRepo: "https://github.com/wawasoft/feedmine-repo",
  instagram: "https://www.instagram.com/feedmineapp/",
  facebook: "https://www.facebook.com/FeedmineApp/",
  status: "in development — iOS app",
  platforms: "iOS 18+",
  license: "MIT",
  maintainer: "Wawasoft",
  href: "/feedmine",
  icon: "/feedmine-symbol.png",
  wordmark: "/feedmine-wordmark.png",
};

export const wawaNote = {
  name: "wawa-note",
  version: "1.0.0",
  summary:
    "An open-source AI workspace for meeting evidence, project memory, tasks, and decisions.",
  description:
    "A free, open-source AI workspace that captures meeting evidence — audio, scans, links, notes — and turns it into a searchable project knowledge store with tasks, decisions, and typed relationships. Agentic AI chat navigates your knowledge like a filesystem.",
  github: "https://github.com/wsmontes/wawa-note-ios",
  status: "v1.0.0 — available now",
  platforms: "iOS 17+",
  license: "MIT",
  href: "/wawa-note",
  icon: "/symbol-gradient.png",
};

export const products = [feedmine, wawaNote];

export const principles = [
  {
    title: "Open source when possible",
    detail:
      "Public code means anyone can inspect, modify, or learn from the work.",
  },
  {
    title: "Local files first",
    detail:
      "Your data stays on your machine. Cloud features are optional, never required.",
  },
  {
    title: "No unnecessary lock-in",
    detail:
      "Export your data in standard formats. Move on whenever you want.",
  },
  {
    title: "Useful before impressive",
    detail:
      "Tools should solve real problems for real people. Polish comes after utility.",
  },
];

export const wawaNoteSections = [
  {
    title: "What it is",
    body: "wawa-note is an AI workspace that captures meeting evidence — audio recordings, document scans, web bookmarks, notes — and transforms it into a canonical project knowledge store. It has an agentic AI chat that navigates your knowledge using shell-like commands, and a project graph with typed relationships, tasks, and decisions, all with evidence provenance.",
  },
  {
    title: "What it does",
    body: "Record meetings with audio and on-device transcription. Scan documents with VisionKit OCR. Import from 10 formats (JSON, Markdown, ICS, SRT, PDF, HTML, RTF, and more). AI extracts, analyzes, and organizes everything automatically. Chat with your knowledge across projects. Browse timeline, task boards, and graph views. Export to Markdown, JSON, CSV, and more.",
  },
  {
    title: "Why I'm building it",
    body: "I wanted a tool where I could capture meeting notes, audio, and project material, have AI help me organize it, and still own my data at the end. Existing AI note apps lock you into their cloud and their AI provider. wawa-note lets you bring your own API keys, choose your provider, and keep everything local.",
  },
  {
    title: "Current status",
    body: "wawa-note v1.0.0 is available on GitHub. It runs on iOS 17+, built with Swift 6.0 and SwiftUI. The core loop — capture, analyze, organize, chat — is fully functional. New features like on-device LLM inference and deeper Apple ecosystem integrations are in progress.",
  },
];

export const feedmineStats = [
  { label: "Sources", value: "34,243" },
  { label: "Countries", value: "101" },
  { label: "OPML files", value: "118" },
  { label: "Topics", value: "17" },
];

export const feedmineFormats = [
  {
    label: "News & articles",
    detail: "RSS, Atom, and JSON Feed from publishers, blogs, and newsrooms worldwide.",
  },
  {
    label: "Podcasts",
    detail: "Audio podcasts from any RSS-based podcast feed, with an in-app player.",
  },
  {
    label: "Video & YouTube",
    detail: "YouTube channel feeds alongside video podcasts and independent video publishers.",
  },
  {
    label: "Forums & community",
    detail: "Discussion boards, community forums, and topic-specific conversation feeds.",
  },
];

export const feedmineSections = [
  {
    title: "What it is",
    body: "Feedmine is an open-source, source-first reader for iPhone, maintained by Wawasoft. It brings articles, podcasts, YouTube channels, video feeds, forums, and independent blogs into one unified feed — without making the algorithm the main character. There are no accounts, no ads in the app, and no black-box ranking. Publishers may include their own ads in their content — that is their business, and Feedmine does not strip or block them. You choose the sources, and Feedmine handles the fetching, parsing, organizing, and exporting.",
  },
  {
    title: "What it does",
    body: "Feedmine reads RSS, Atom, JSON Feed, podcast feeds, YouTube channels, and pasted links. A fairness-aware scheduler called Reservoir interleaves sources so no single publisher dominates your feed. The CircadianEngine adjusts typography and palette to the time of day. Tiered full-text search finds matches across sources and tags, saved items, and reading history. Bookmarks, custom collections, saved searches, and OPML import/export round out the toolkit.",
  },
  {
    title: "The catalog",
    body: "Feedmine ships with a curated catalog of 34,243 sources across 101 countries and 17 topics — news, arts, technology, sports, science, food, travel, music, and more. Each source is content-analyzed for language, format, freshness, and activity level. Sources that go dormant are kept searchable but disabled by default, so your feed stays clean. The catalog is open for community contributions through the feeds repository on GitHub — anyone can propose new sources or updates.",
  },
  {
    title: "Why I'm building it",
    body: "News discovery has moved into feeds that optimize for retention, outrage, and platform control. Podcast apps push their own exclusives. Video feeds are locked inside YouTube's algorithmic loop. I wanted one reader that points back to publishers, makes local and global sources equally discoverable, and lets people build their own information diet — across formats — without accounts, ads, or a ranking system they can't inspect.",
  },
  {
    title: "Current status",
    body: "Feedmine is in active development for iOS 18+. The SwiftUI app, feed engine, SQLite catalog, tiered search, bookmarks, OPML import pipeline, export tools, circadian theming, and brand system are all in place. The remaining work is focused on stability, onboarding, dark mode, and App Store readiness.",
  },
];

export interface Project {
  slug: string;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  repo: string;
  added: string;
  notes: string[];
  orb: "summon" | "independent" | "support" | "command" | "magic";
}

export const projects: Project[] = [
  {
    slug: "handy-plus",
    title: "Handy+",
    kind: "Desktop application",
    description:
      "Offline speech-to-text for Windows. Press a shortcut, speak, and turn your voice into text in any app.",
    tags: ["Rust", "Tauri", "React"],
    repo: "HandyPlus",
    added: "2026-12-07T08:00:00Z",
    orb: "summon",
    notes: [
      "Handy+ builds on the open-source Handy desktop app, with a focus on the Windows dictation workflow. Transcription runs locally, so the audio stays on the machine.",
      "Single-modifier shortcuts make dictation easier to reach. Per-language shortcuts let you choose a language, a post-processing prompt, and a model together. The dictionary can also feed terms into the post-processing prompt.",
    ],
  },
  {
    slug: "ai-commit",
    title: "AI-Commit",
    kind: "Developer tool",
    description:
      "A Rust CLI that drafts a commit message from your changes and recent commit history.",
    tags: ["Rust", "CLI"],
    repo: "AI-Commit",
    added: "2026-12-07T11:00:00Z",
    orb: "independent",
    notes: [
      "AI-Commit combines the tracked changes in a repository with recent commits from the current author. It also reads repository instructions when available, giving the model examples of the project’s conventions.",
      "The command can print its assembled prompt and token counts in dry-run mode. Model, endpoint, and context limits are configurable.",
    ],
  },
  {
    slug: "tantivy-file-search",
    title: "Tantivy File Search",
    kind: "Developer tool",
    description:
      "An in-memory full-text search server that lets MCP clients search local project files.",
    tags: ["Rust", "MCP"],
    repo: "Tantivy-File-Search-MCP",
    added: "2026-12-07T10:00:00Z",
    orb: "support",
    notes: [
      "The server walks a directory, skips binary files, respects Git ignore rules, and builds an in-memory Tantivy index over text files.",
      "Search results include a score and surrounding lines. A separate read tool lets a client follow up on a useful match without guessing at its context.",
    ],
  },
  {
    slug: "atelier-loopfinder",
    title: "Atelier Loopfinder",
    kind: "Game utility",
    description:
      "A recipe search tool for finding crafting loops in Atelier Ryza.",
    tags: ["Python", "CLI"],
    repo: "atelier_loopfinder",
    added: "2026-12-07T09:00:00Z",
    orb: "command",
    notes: [
      "Atelier recipes can use an item directly or accept a category of ingredients. Loopfinder looks for recipes whose outputs feed another recipe and eventually return to the starting item.",
      "The CLI can search for an item, list its uses, or find loops of a chosen size. A CSV include column lets players restrict the search to recipes available in their playthrough.",
    ],
  },
  {
    slug: "ai-downloader",
    title: "AI Downloader",
    kind: "Desktop application",
    description:
      "A Python file downloader with a Qt interface, built as an early experiment with OpenAI Codex.",
    tags: ["Python", "Qt"],
    repo: "ai-downloader",
    added: "2026-12-07T07:00:00Z",
    orb: "magic",
    notes: [
      "This small desktop application explores how much of a usable Python GUI an early coding assistant could generate from a prompt.",
      "The repository includes the resulting source and downloadable releases. The project icon was created with Stable Diffusion.",
    ],
  },
];
export const featured = projects.find(
  (project) => project.slug === "handy-plus",
)!;
export const latestProjects = [...projects].sort((a, b) =>
  b.added.localeCompare(a.added),
);

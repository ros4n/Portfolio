// The content of data/site.js in the two other shapes the site shows it in:
// JSON files (written by vite.config.js) and SQL tables (views/DataView.jsx).
import { about, profile, projects, skills } from "../data/site.js";

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const link = (p, label) => p.links.find((l) => l.label === label)?.href ?? null;

const project = (p) => ({
  id: slug(p.name),
  name: p.name,
  tagline: p.tagline,
  description: p.description,
  tech: p.tech,
  ...(p.flow && { how_it_works: p.flow }),
  live: link(p, "Live"),
  source: link(p, "Source"),
});

/** Path to body, for every endpoint. */
export const endpoints = {
  "/v1/profile.json": {
    name: profile.name,
    role: profile.role,
    looking_for: profile.lookingFor,
    email: profile.email,
    github: profile.github,
    about,
  },
  "/v1/projects.json": projects.map(({ name, tagline, links }) => ({
    id: slug(name), name, tagline, live: link({ links }, "Live"), url: `/v1/projects/${slug(name)}.json`,
  })),
  ...Object.fromEntries(projects.map((p) => [`/v1/projects/${slug(p.name)}.json`, project(p)])),
  "/v1/skills.json": Object.fromEntries(skills.map((s) => [s.group, s.items])),
};

const plain = (tech) => tech.replace(/ \d+$/, "");

/** Tables for the in-browser database: columns, then rows. */
export const tables = {
  profile: {
    columns: ["name", "role", "looking_for", "email"],
    rows: [[profile.name, profile.role, profile.lookingFor, profile.email]],
  },
  projects: {
    columns: ["id", "name", "tagline", "live_url", "source_url"],
    rows: projects.map((p, i) => [i + 1, p.name, p.tagline, link(p, "Live"), link(p, "Source")]),
  },
  project_tech: {
    columns: ["project_id", "tech"],
    rows: projects.flatMap((p, i) => p.tech.map((t) => [i + 1, plain(t)])),
  },
  skills: {
    columns: ["area", "name"],
    rows: skills.flatMap((s) => s.items.map((name) => [s.group, name])),
  },
};
